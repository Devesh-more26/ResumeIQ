from django.shortcuts import render
from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import *
from .serializer import *
import uuid
from django.core.cache import cache
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from .resume_utils import extract_resume_text
from .ai_service import analyze_resume

# Create your views here.

class ResumeViews(viewsets.ModelViewSet):
    queryset = Resume.objects.all()
    serializer_class = ResumeSerializer

    def create(self, request, *args, **kwargs):
        uploaded_file = request.FILES['file'] 

        resume = Resume.objects.create(
            title = uploaded_file.name,
            file_name = uploaded_file.name,
            file_type = uploaded_file.content_type,
            file_data = uploaded_file.read(),
        )


        serializer = ResumeSerializer(resume)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class UploadResumeView(APIView):

    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):

        uploaded_file = request.FILES.get("file")

        if not uploaded_file:
            return Response(
                {"error": "Please upload a resume."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if uploaded_file.size > 5 * 1024 * 1024:
            return Response(
                {"error": "File size must be below 5 MB."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            resume_text = extract_resume_text(uploaded_file)
            print(resume_text)

            if not resume_text.strip():
                return Response(
                    {"error": "Could not extract text from this document."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            upload_id = str(uuid.uuid4())

            cache.set(
                f"resume_{upload_id}",
                resume_text,
                timeout=1800
            )

            return Response({
                "message": "Resume uploaded successfully.",
                "upload_id": upload_id,
                "file_name": uploaded_file.name
            })

        except ValueError as error:

            return Response(
                {"error": str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        except Exception:

            return Response(
                {"error": "Something went wrong while processing the file."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )



class AnalyzeResumeView(APIView):

    def post(self, request):

        upload_id = request.data.get("upload_id")

        if not upload_id:
            return Response(
                {"error": "Upload ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        resume_text = cache.get(f"resume_{upload_id}")

        if not resume_text:
            return Response(
                {"error": "Resume expired. Please upload again."},
                status=status.HTTP_404_NOT_FOUND
            )

        try:
            
            result = analyze_resume(resume_text)

            return Response({
                "message": "Analysis completed.",
                "analysis": result
            })

        except Exception as e:

            print("GEMINI API ERROR:", str(e))
            
            return Response(
                {"error": "AI analysis failed.",
                 "details": str(e)   },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
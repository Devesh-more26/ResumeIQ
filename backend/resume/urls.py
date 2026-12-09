from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *


# router = DefaultRouter()

# router.register('resume', ResumeViews, basename='resume')
# router.register('resume/upload', UploadResumeView, basename='upload-resume')
# router.register('resume/analyze', AnalyzeResumeView, basename='analyze-resume')

urlpatterns = [
    path(
        "upload/",
        UploadResumeView.as_view(),
        name="upload-resume"
    ),

    path(
        "analyze/",
        AnalyzeResumeView.as_view(),
        name="analyze-resume"
    ),
]
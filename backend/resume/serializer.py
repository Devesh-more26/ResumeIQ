from rest_framework import serializers
from .models import *

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = [
            'id',
            'title',
            'resume_text',
            'uploaded_at',
        ]

        
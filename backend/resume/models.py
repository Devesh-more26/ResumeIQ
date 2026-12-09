from django.db import models

# Create your models here.


class Resume(models.Model):
    id = models.IntegerField(primary_key=True)
    title = models.CharField(max_length=200)
    resume_text = models.TextField()
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
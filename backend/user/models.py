from django.db import models
from django.contrib.auth.models import AbstractBaseUser, AbstractUser

# Create your models here.
class User(AbstractUser):

    def __str__(self):
        return self.email
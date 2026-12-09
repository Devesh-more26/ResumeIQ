from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import User


class RegisterViewTests(APITestCase):
    def test_register_returns_created_and_creates_user(self):
        data = {
            "username": "testuser",
            "email": "test@example.com",
            "password": "strongpassword123",
        }

        response = self.client.post(reverse("register"), data=data, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username="testuser").exists())


class LoginViewTests(APITestCase):
    def test_login_with_email_and_password_returns_tokens(self):
        user = User.objects.create_user(
            username="loginuser",
            email="login@example.com",
            password="strongpassword123",
        )

        response = self.client.post(
            reverse("login"),
            data={"email": user.email, "password": "strongpassword123"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.json())
        self.assertIn("refresh", response.json())

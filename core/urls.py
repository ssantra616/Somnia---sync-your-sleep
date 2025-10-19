from django.urls import path
from . import views

app_name = "core"

urlpatterns = [
    path("", views.home, name="home"),
    path("getting-started/", views.getting_started, name="getting_started"),
    path("create/", views.create, name="create"),
    path("dashboard/", views.dashboard, name="dashboard"),
]

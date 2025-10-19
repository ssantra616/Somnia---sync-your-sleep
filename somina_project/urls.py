from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Correct: include() takes a tuple when using namespace
    path('', include(('core.urls', 'core'), namespace='core')),
    path('', include(('sleepsync.urls', 'sleepsync'), namespace='sleepsync')),
]


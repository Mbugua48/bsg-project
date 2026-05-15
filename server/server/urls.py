from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/clients/', include('apps.clients.urls')),
    path('api/leads/', include('apps.leads.urls')),
    path('api/projects/', include('apps.projects.urls')),
    path('api/staff/', include('apps.staff.urls')),
    path('api/dashboard/', include('apps.dashboard.urls')),
]

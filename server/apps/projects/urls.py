from rest_framework.routers import DefaultRouter
from .views import ProjectViewSet, MilestoneViewSet

router = DefaultRouter()
router.register(r'milestones', MilestoneViewSet, basename='milestone')
router.register(r'', ProjectViewSet, basename='project')
urlpatterns = router.urls

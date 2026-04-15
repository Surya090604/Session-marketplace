from rest_framework.routers import DefaultRouter
from .views import SessionViewSet

router = DefaultRouter()
router.register("", SessionViewSet)

urlpatterns = router.urls
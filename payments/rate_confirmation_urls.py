from rest_framework.routers import DefaultRouter

from .views import RateConfirmationViewSet

router = DefaultRouter()
router.register(r"", RateConfirmationViewSet, basename="rate-confirmation")

urlpatterns = router.urls

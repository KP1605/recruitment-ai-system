from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from accounts.views import AdminSummaryView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/admin/summary/", AdminSummaryView.as_view(), name="admin-summary"),
    path("api/candidates/", include("candidates.urls")),
    path("api/interviews/", include("interviews.urls")),
    path("api/call-logs/", include("call_logs.urls")),
    path("api/payments/", include("payments.urls")),
    path("api/rate-confirmations/", include("payments.rate_confirmation_urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

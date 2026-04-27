from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    LoginView,
    UserListView,
    CreateUserView,
    UpdateUserView,
    DeleteUserView,
    BuyerListView,
    CreateBuyerView,
    UpdateBuyerView,
    DeleteBuyerView,
    CountryListView,
    AuctionHouseListCreateView,
    AuctionHouseRetrieveUpdateDestroyView,
    FreightChargeListCreateView,
    FreightChargeRetrieveUpdateDestroyView,
    ServiceChargeListCreateView,
    ServiceChargeRetrieveUpdateDestroyView,
    ListBuyersForAgentView,
    AssignBuyersToAgentView,
    UpdateAgentBuyerAssignmentView,
    DeleteAgentBuyerAssignmentView,
    AgencyDocumentViewSet,
    ApplicantReceivingListView,
    CreateApplicantReceivingView,
    DeleteApplicantReceivingView,
    UpdateApplicantReceivingView,
    GroupedApplicantReceivingListView,
    AdminAgencyDocumentViewSet,
    ApplicantPayableViewSet,
    SurrenderedUnitViewSet,
    GroupedApplicantPayableListView,
    GetApplicantReceivingView,ExpenseViewSet,IncomeExpenseSummaryView,PayrollView,GeneratePayrollView,UserSalaryViewSet,getUserTypeUsers,AttendanceViewSet,NotificationView
)
from . import views


router = DefaultRouter()
router.register(r"agency-documents", AgencyDocumentViewSet, basename="agency-documents")
router.register(
    r"admin-agency-documents",
    AdminAgencyDocumentViewSet,
    basename="admin-agency-documents",
)
router.register(
    r"applicant-payables", ApplicantPayableViewSet, basename="applicant-payables"
)
router.register(
    r"surrendered-units", SurrenderedUnitViewSet, basename="surrendered-units"
)
router.register(r'expenses', ExpenseViewSet)

router.register(r'attendance', AttendanceViewSet)

router.register(r'user-salaries', UserSalaryViewSet)


urlpatterns = [
    path("", include(router.urls)),
    path("login/", LoginView.as_view(), name="login"),
    path("users/", UserListView.as_view(), name="user-list"),
    path("users/create/", CreateUserView.as_view(), name="user-create"),
    path("users/<int:id>/update/", UpdateUserView.as_view(), name="user-update"),
    path("users/<int:id>/delete/", DeleteUserView.as_view(), name="user-delete"),
    path("agency-list/", views.getAgencyList),
    path("agents-list/", views.getAgentsList),
    # path('auction-houses/', views.getAuctionHouses),
    path("buyers/", BuyerListView.as_view(), name="buyer-list"),
    path("buyers/create/", CreateBuyerView.as_view(), name="buyer-create"),
    path("buyers/<int:id>/update/", UpdateBuyerView.as_view(), name="buyer-update"),
    path("buyers/<int:id>/delete/", DeleteBuyerView.as_view(), name="buyer-delete"),
    path("countries/", CountryListView.as_view(), name="country-list"),
    path(
        "auction-houses/",
        AuctionHouseListCreateView.as_view(),
        name="auction-house-list-create",
    ),
    path(
        "auction-houses/<int:pk>/",
        AuctionHouseRetrieveUpdateDestroyView.as_view(),
        name="auction-house-detail",
    ),
    # ServiceCharge URLs
    path(
        "service-charges/",
        ServiceChargeListCreateView.as_view(),
        name="service-charge-list-create",
    ),
    path(
        "service-charges/<int:pk>/",
        ServiceChargeRetrieveUpdateDestroyView.as_view(),
        name="service-charge-detail",
    ),
    # FreightCharge URLs
    path(
        "freight-charges/",
        FreightChargeListCreateView.as_view(),
        name="freight-charge-list-create",
    ),
    path(
        "freight-charges/<int:pk>/",
        FreightChargeRetrieveUpdateDestroyView.as_view(),
        name="freight-charge-detail",
    ),
    path(
        "agent/<int:user_id>/buyers/",
        ListBuyersForAgentView.as_view(),
        name="list_buyers_for_agent",
    ),
    path(
        "assign-buyers/",
        AssignBuyersToAgentView.as_view(),
        name="assign_buyers_to_agent",
    ),
    path(
        "agent-buyer-assignment/<int:pk>/update/",
        UpdateAgentBuyerAssignmentView.as_view(),
        name="update-agent-buyer-assignment",
    ),
    path(
        "agent-buyer-assignment/<int:pk>/delete/",
        DeleteAgentBuyerAssignmentView.as_view(),
        name="delete-agent-buyer-assignment",
    ),
    path(
        "applicant-receivings/",
        ApplicantReceivingListView.as_view(),
        name="applicant-receiving-list",
    ),
    path(
        "applicant-receivings/create/",
        CreateApplicantReceivingView.as_view(),
        name="applicant-receiving-create",
    ),
    path(
        "applicant-receivings/<int:id>/update/",
        UpdateApplicantReceivingView.as_view(),
        name="applicant-receiving-update",
    ),
    path(
        "applicant-receivings/<int:id>/delete/",
        DeleteApplicantReceivingView.as_view(),
        name="applicant-receiving-delete",
    ),
     path(
        "applicant-receiving/<int:id>/",
        GetApplicantReceivingView.as_view(),
        name="applicant-receiving",
    ),
    path(
        "applicant-receivings/grouped/",
        GroupedApplicantReceivingListView.as_view(),
        name="grouped-applicant-receiving-list",
    ),
    path(
        "payables/grouped/",
        GroupedApplicantPayableListView.as_view(),
        name="grouped-applicant-payable-list",
    ),
    path('income-expense-summary/', IncomeExpenseSummaryView.as_view(), name='income-expense-summary'),
    path('payroll/', PayrollView.as_view(), name='payroll'),
    path('payroll/generate/', GeneratePayrollView.as_view(), name='generate_payroll'),
    path('get-users/user/', getUserTypeUsers),
    path('notifications/', NotificationView.as_view(), name='notifications'),

]

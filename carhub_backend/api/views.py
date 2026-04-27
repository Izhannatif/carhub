import json
from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, action
from rest_framework_simplejwt.tokens import RefreshToken
from datetime import datetime,date,timedelta
from django.utils import timezone
from django.contrib.auth import authenticate
from .serializers import (
    SalarySerializer,
    UserSerializer,
    CreateUserSerializer,
    BuyerSerializer,
    CreateBuyerSerializer,
    AuctionHouseSerializer,
    FreightChargeSerializer,
    ServiceChargeSerializer,
    AgentBuyerAssignmentSerializer,
    AgentBuyerAssignmentCreateSerializer,
    AgencyDocumentSerializer,
    ApplicantReceivingSerializer,
    CreateApplicantReceivingSerializer,
    GroupedApplicantReceivingSerializer,
    AdminAgencyDocumentSerializer,
    ApplicantPayableSerializer,
    SurrenderedUnitSerializer,
    CreateApplicantPayableSerializer,
    GroupedApplicantPayableSerializer,
    ExpenseSerializer,
    IncomeExpenseSummarySerializer,
    UserSalarySerializer,AttendanceSerializer
)
from .models import (
    CustomUser,
    Buyer,
    AuctionHouse,
    ServiceCharge,
    FreightCharge,
    AgentBuyerAssignment,
    AgencyDocument,
    ApplicantReceiving,
    AdminAgencyDocument,
    SurrenderedUnit,
    ApplicantPayable,
    Expense,
    Attendance,
    Salary
)
from rest_framework.generics import UpdateAPIView, DestroyAPIView
from rest_framework.exceptions import NotFound
from django_countries import countries
from django_countries.fields import CountryField
from rest_framework.viewsets import ModelViewSet
from django.db.models import Sum, F
from django.db import transaction
import logging
import math

class LoginView(APIView):
    def post(self, request, *args, **kwargs):
        username = request.data.get("username")
        password = request.data.get("password")

        # Authenticate user
        user = authenticate(username=username, password=password)
        print(username)
        print(password)
        if user:
            # Generate tokens
            refresh = RefreshToken.for_user(user)
            return Response(
                {
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                    "user": {
                        "username": user.username,
                        "email": user.email,
                        "user_type": user.user_type,
                        "id":user.id,
                    },
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED
        )


class UserListView(generics.ListAPIView):
    queryset = CustomUser.objects.all()
    serializer_class = UserSerializer
    # permission_classes = [permissions.IsAuthenticated]


class CreateUserView(generics.CreateAPIView):
    serializer_class = CreateUserSerializer
    # permission_classes = [permissions.IsAuthenticated]


class UpdateUserView(generics.UpdateAPIView):
    queryset = CustomUser.objects.all()
    serializer_class = UserSerializer
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class DeleteUserView(generics.DestroyAPIView):
    queryset = CustomUser.objects.all()
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


# List all Buyers
class BuyerListView(generics.ListAPIView):
    queryset = Buyer.objects.all()
    serializer_class = BuyerSerializer
    # permission_classes = [permissions.IsAuthenticated]


# Create a new Buyer
class CreateBuyerView(generics.CreateAPIView):
    serializer_class = CreateBuyerSerializer
    # permission_classes = [permissions.IsAuthenticated]


# Update an existing Buyer
class UpdateBuyerView(generics.UpdateAPIView):
    queryset = Buyer.objects.all()
    serializer_class = BuyerSerializer
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


# Delete a Buyer
class DeleteBuyerView(generics.DestroyAPIView):
    queryset = Buyer.objects.all()
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class CountryListView(APIView):
    def get(self, request):
        country_choices = [
            (country_code, country_name) for country_code, country_name in countries
        ]
        return Response(country_choices)


class AuctionHouseListCreateView(generics.ListCreateAPIView):
    queryset = AuctionHouse.objects.all()
    serializer_class = AuctionHouseSerializer


class AuctionHouseRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AuctionHouse.objects.all()
    serializer_class = AuctionHouseSerializer


# ServiceCharge Views
class ServiceChargeListCreateView(generics.ListCreateAPIView):
    queryset = ServiceCharge.objects.all()
    serializer_class = ServiceChargeSerializer


class ServiceChargeRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ServiceCharge.objects.all()
    serializer_class = ServiceChargeSerializer


# FreightCharge Views
class FreightChargeListCreateView(generics.ListCreateAPIView):
    queryset = FreightCharge.objects.all()
    serializer_class = FreightChargeSerializer


class FreightChargeRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = FreightCharge.objects.all()
    serializer_class = FreightChargeSerializer


class AssignBuyersToAgentView(APIView):
    def post(self, request):
        serializer = AgentBuyerAssignmentCreateSerializer(data=request.data, many=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Buyers assigned successfully"},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ListBuyersForAgentView(APIView):
    def get(self, request, user_id):
        try:
            user = CustomUser.objects.get(id=user_id, user_type="USER")
            assignments = AgentBuyerAssignment.objects.filter(user=user)
            serializer = AgentBuyerAssignmentSerializer(assignments, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except CustomUser.DoesNotExist:
            return Response(
                {"error": "Agent not found"}, status=status.HTTP_404_NOT_FOUND
            )


class UpdateAgentBuyerAssignmentView(UpdateAPIView):
    queryset = AgentBuyerAssignment.objects.all()
    serializer_class = AgentBuyerAssignmentCreateSerializer

    def get_object(self):
        try:
            return AgentBuyerAssignment.objects.get(id=self.kwargs["pk"])
        except AgentBuyerAssignment.DoesNotExist:
            raise NotFound("Assignment not found")


class DeleteAgentBuyerAssignmentView(DestroyAPIView):
    queryset = AgentBuyerAssignment.objects.all()

    def get_object(self):
        try:
            return AgentBuyerAssignment.objects.get(id=self.kwargs["pk"])
        except AgentBuyerAssignment.DoesNotExist:
            raise NotFound("Assignment not found")


class AgencyDocumentViewSet(ModelViewSet):
    queryset = AgencyDocument.objects.filter(is_surrendered=False)
    serializer_class = AgencyDocumentSerializer

    @action(detail=False, methods=["GET"])
    def all_documents(self, request):
        queryset = AgencyDocument.objects.all()
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


@api_view(["GET"])
def getAgencyList(request):
    agencies = CustomUser.objects.filter(user_type="AGENCY")
    serializer = UserSerializer(agencies, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["GET"])
def getAgentsList(request):
    agents = CustomUser.objects.filter(user_type="USER")
    serializer = UserSerializer(agents, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["GET"])
def getAuctionHouses(request):
    auction_houses = AuctionHouse.objects.all()
    serializer = AuctionHouseSerializer(auction_houses, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


class ApplicantReceivingListView(generics.ListAPIView):
    queryset = ApplicantReceiving.objects.all()
    serializer_class = ApplicantReceivingSerializer
    # permission_classes = [permissions.IsAuthenticated]


# @api_view(['GET'])
# def getAplicantReceiving(request,id):
#     recevings = ApplicantReceiving.objects.filter(id=id)
#     serializer = ApplicantReceivingSerializer(recevings,many=False)
#     print(serializer.data)
#     return Response(serializer.data,status=status.HTTP_200_OK)


class GetApplicantReceivingView(generics.RetrieveAPIView):
    queryset = ApplicantReceiving.objects.all()
    serializer_class = ApplicantReceivingSerializer
    lookup_field = "id"


class CreateApplicantReceivingView(generics.CreateAPIView):
    serializer_class = CreateApplicantReceivingSerializer
    # permission_classes = [permissions.IsAuthenticated]


class UpdateApplicantReceivingView(generics.UpdateAPIView):
    queryset = ApplicantReceiving.objects.all()
    serializer_class = ApplicantReceivingSerializer
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class DeleteApplicantReceivingView(generics.DestroyAPIView):
    queryset = ApplicantReceiving.objects.all()
    # permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class GroupedApplicantReceivingListView(APIView):
    def get(self, request, *args, **kwargs):
        grouped_data = ApplicantReceiving.objects.values("agency_document").distinct()
        serializer = GroupedApplicantReceivingSerializer(grouped_data, many=True)
        return Response(serializer.data)


class AdminAgencyDocumentViewSet(ModelViewSet):
    queryset = AdminAgencyDocument.objects.all()
    serializer_class = AdminAgencyDocumentSerializer

    @action(detail=False, methods=["post"])
    def create_for_agency_document(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            self.perform_create(serializer)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def perform_create(self, serializer):
        serializer.save()

    @action(detail=True, methods=["get"])
    def get_for_agency_document(self, request, pk=None):
        try:
            admin_document = AdminAgencyDocument.objects.get(original_document_id=pk)
        except AdminAgencyDocument.DoesNotExist:
            return Response(
                {"error": "AdminAgencyDocument not found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = self.get_serializer(admin_document)
        return Response(serializer.data)


class ApplicantPayableViewSet(ModelViewSet):
    queryset = ApplicantPayable.objects.all()
    serializer_class = ApplicantPayableSerializer

    def get_serializer_class(self):
        if self.action == "create":
            return CreateApplicantPayableSerializer
        return self.serializer_class


class GroupedApplicantPayableListView(generics.ListAPIView):
    serializer_class = GroupedApplicantPayableSerializer

    def get_queryset(self):
        return ApplicantPayable.objects.values("agency_document").distinct()


class SurrenderedUnitViewSet(ModelViewSet):
    queryset = SurrenderedUnit.objects.all()
    serializer_class = SurrenderedUnitSerializer


class ExpenseViewSet(ModelViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer


class IncomeExpenseSummaryView(APIView):
    def get(self, request):
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')

        if not start_date or not end_date:
            # Default to current month if no date range is provided
            today = timezone.now().date()
            start_date = today.replace(day=1)
            end_date = today

        # Income breakdown
        income_breakdown = list(ApplicantReceiving.objects.filter(
            date_of_receiving__range=[start_date, end_date]
        ).annotate(
            vehicle_name=F('agency_document__vehicle_name'),
            chassis=F('agency_document__chassis'),
            buyer_name=F('agency_document__buyer__name'),
            buyer_country=F('agency_document__buyer__country'),
            agent_name=F('agency_document__agent__username'),
            date_of_payment=F('date_of_receiving'),
        ).values(
            'vehicle_name', 'chassis', 'buyer_name', 'buyer_country', 
            'agent_name', 'date_of_payment', 'amount_received'
        ))

        # Expense breakdown
        expense_breakdown = list(Expense.objects.filter(
            date__range=[start_date, end_date]
        ).values('category', 'description', 'date', 'amount'))

        payable_breakdown = list(ApplicantPayable.objects.filter(
            date_of_payment__range=[start_date, end_date]
        ).annotate(
            vehicle_name=F('agency_document__vehicle_name'),
            chassis=F('agency_document__chassis'),
            buyer_name=F('agency_document__buyer__name'),
            buyer_country=F('agency_document__buyer__country'),
            agent_name=F('agency_document__agent__username'),
        ).values(
            'vehicle_name', 'chassis', 'buyer_name', 'buyer_country', 
            'agent_name', 'date_of_payment', 'amount_paid', 'reason'
        ))
        print('Income')
        print(income_breakdown)
        print('Expense')
        print(expense_breakdown)
        print('Payable')
        print(payable_breakdown)
        # Calculate totals
        total_income = sum(item['amount_received'] for item in income_breakdown)
        total_expense = sum(item['amount'] for item in expense_breakdown) + sum(item['amount_paid'] for item in payable_breakdown)
        net_profit = total_income - total_expense
        print('total income', total_income)
        print('total expense', total_expense)
        
        summary = {
            'start_date': start_date,
            'end_date': end_date,
            'total_income': total_income,
            'total_expense': total_expense,
            'net_profit': net_profit,
            'income_breakdown': income_breakdown,
            'expense_breakdown': expense_breakdown,
            'payable_breakdown': payable_breakdown,
        }
        print(summary)

        serializer = IncomeExpenseSummarySerializer(summary)
        return Response(serializer.data)
    
    
OFFICE_LAT = 24.880899555340445
OFFICE_LON = 67.03552174132618
ALLOWED_RADIUS = 1  # in kilometers
# 24.880899555340445, 67.03552174132618

class AttendanceViewSet(ModelViewSet):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    # permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Attendance.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def clock_in(self, request):
        user = request.user
        date = timezone.now().date()
        time = timezone.now().time()
        location = request.data.get('location', '')

        lat, lon = map(float, location.split(','))
        if not self.is_within_office(lat, lon):
            return Response({'detail': 'You are not within the office premises.'}, status=status.HTTP_400_BAD_REQUEST)

        attendance, created = Attendance.objects.get_or_create(
            user=user,
            date=date,
            defaults={'clock_in': time, 'is_present': True, 'location': location}
        )

        if not created:
            return Response({'detail': 'Already clocked in for today.'}, status=status.HTTP_400_BAD_REQUEST)

        # Check if late
        if time.hour >= 9 and time.minute > 0:  # Assuming work starts at 9:00 AM
            attendance.is_late = True
            attendance.save()

        serializer = self.get_serializer(attendance)
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def clock_out(self, request):
        user = request.user
        date = timezone.now().date()
        time = timezone.now().time()
        location = request.data.get('location', '')

        lat, lon = map(float, location.split(','))
        if not self.is_within_office(lat, lon):
            return Response({'detail': 'You are not within the office premises.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            attendance = Attendance.objects.get(user=user, date=date)
        except Attendance.DoesNotExist:
            return Response({'detail': 'No clock-in record found for today.'}, status=status.HTTP_400_BAD_REQUEST)

        attendance.clock_out = time
        
        # Check if half day
        if attendance.clock_in:
            duration = timezone.datetime.combine(date, time) - timezone.datetime.combine(date, attendance.clock_in)
            if duration.total_seconds() / 3600 < 4:  # Less than 4 hours
                attendance.is_half_day = True

        attendance.save()
        serializer = self.get_serializer(attendance)
        return Response(serializer.data)

    def is_within_office(self, lat, lon):
        distance = self.get_distance_from_latlon(OFFICE_LAT, OFFICE_LON, lat, lon)
        return distance <= ALLOWED_RADIUS

    def get_distance_from_latlon(self, lat1, lon1, lat2, lon2):
        R = 6371  # Radius of the earth in km
        dLat = math.radians(lat2 - lat1)
        dLon = math.radians(lon2 - lon1)
        a = (
            math.sin(dLat / 2) * math.sin(dLat / 2) +
            math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
            math.sin(dLon / 2) * math.sin(dLon / 2)
        )
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        d = R * c  # Distance in km
        return d
    

logger = logging.getLogger(__name__)

# def generate_monthly_payroll(year, month):
#     start_date = date(year, month, 1)
#     if month == 12:
#         end_date = date(year + 1, 1, 1) - timezone.timedelta(days=1)
#     else:
#         end_date = date(year, month + 1, 1) - timezone.timedelta(days=1)
    
#     logger.info(f"Generating payroll for period: {start_date} to {end_date}")

#     for user in CustomUser.objects.filter(user_type='USER'):
#         logger.info(f"Processing user: {user.username}")
#         try:
#             with transaction.atomic():
#                 attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
#                 total_presents = attendance.filter(status='PRESENT').count() 
#                 paid_leaves = 2  # Default paid leaves per month
#                 unpaid_leaves = attendance.filter(status='ABSENT').count() - paid_leaves
#                 half_days = attendance.filter(status='HALF_DAY').count()
#                 lates = attendance.filter(status='LATE').count()

#                 logger.info(f"Attendance for {user.username}: Total Presents: {total_presents}, Unpaid leaves: {unpaid_leaves}, Half days: {half_days}, Lates: {lates}")
#                 print(attendance)
#                 print(f"Attendance for {user.username}: Total Presents: {total_presents}, Unpaid leaves: {unpaid_leaves}, Half days: {half_days}, Lates: {lates}")

#                 try:
#                     salary, created = Salary.objects.get_or_create(
#                         user=user,
#                         month=start_date,
#                         defaults={
#                             'base_salary': user.base_salary,
#                             'commission_rate': user.commission_rate,
#                         }
#                     )
#                     logger.info(f"Salary {'created' if created else 'retrieved'} for {user.username}")
#                 except Exception as e:
#                     logger.error(f"Error creating/retrieving salary for {user.username}: {str(e)}")
#                     raise

#                 salary.paid_leaves = min(paid_leaves, 2)  # Max 2 paid leaves
#                 salary.unpaid_leaves = max(unpaid_leaves, 0)
#                 salary.half_days = half_days
#                 salary.lates = lates

#                 try:
#                     salary.save()
#                     logger.info(f"Salary saved for {user.username}")
#                 except Exception as e:
#                     logger.error(f"Error saving salary for {user.username}: {str(e)}")
#                     raise

#                 # Create or update the corresponding expense
#                 # try:
#                 #     Expense.objects.update_or_create(
#                 #         date=end_date,
#                 #         category='SALARY',
#                 #         is_salary_expense=True,
#                 #         related_salary=salary,
#                 #         defaults={
#                 #             'amount': salary.total_salary,
#                 #             'description': f"Salary payment for {user.username} - {start_date.strftime('%B %Y')}",
#                 #         }
#                 #     )
#                 #     logger.info(f"Expense created/updated for {user.username}")
#                 # except Exception as e:
#                 #     logger.error(f"Error creating/updating expense for {user.username}: {str(e)}")
#                 #     raise

#         except Exception as e:
#             logger.error(f"Error processing payroll for {user.username}: {str(e)}")

#     return Salary.objects.filter(month=start_date)


# class PayrollView(APIView):
#     # permission_classes = [IsAuthenticated]

#     def get(self, request):
#         end_date = request.query_params.get('end_date', date.today().strftime('%Y-%m-%d'))
#         start_date = request.query_params.get('start_date', (date.today().replace(day=1) - timedelta(days=1)).replace(day=1).strftime('%Y-%m-%d'))
        
#         try:
#             start_date = datetime.strptime(start_date, '%Y-%m-%d').date()
#             end_date = datetime.strptime(end_date, '%Y-%m-%d').date()
#         except ValueError:
#             return Response({'error': 'Invalid date format. Use YYYY-MM-DD.'}, status=status.HTTP_400_BAD_REQUEST)
        
#         user = request.user
#         print(user)
#         attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
        
#         total_days = (end_date - start_date).days + 1
#         present_days = attendance.filter(is_present=True).count()
#         half_days = attendance.filter(is_half_day=True).count()
#         late_days = attendance.filter(is_late=True).count()
        
#         # Calculate salary based on attendance
#         base_salary = user.salary  # Assuming there's a salary field in the User model
#         daily_rate = base_salary / 30  # Assuming 30 days per month
        
#         deductions = (late_days * 0.1 + half_days * 0.5) * daily_rate
#         actual_salary = base_salary - deductions
        
#         payroll_data = {
#             'user': user.username,
#             'start_date': start_date,
#             'end_date': end_date,
#             'total_days': total_days,
#             'present_days': present_days,
#             'half_days': half_days,
#             'late_days': late_days,
#             'base_salary': base_salary,
#             'deductions': deductions,
#             'actual_salary': actual_salary
#         }
        
#         return Response(payroll_data)
    
# class GeneratePayrollView(APIView):
#     def post(self, request):
#         year = request.data.get('year')
#         month = request.data.get('month')
        
#         if not year or not month:
#             return Response({'error': 'Year and month are required'}, status=status.HTTP_400_BAD_REQUEST)
        
#         try:
#             print(year)
#             print(month)
#             generate_monthly_payroll(year, month)
#             return Response({'message': 'Payroll generated successfully'}, status=status.HTTP_200_OK)
#         except Exception as e:
#             print('yahan error araha hai')
#             return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# def generate_monthly_payroll(year, month):
#     start_date = date(year, month, 1)
#     if month == 12:
#         end_date = date(year + 1, 1, 1) - timedelta(days=1)
#     else:
#         end_date = date(year, month + 1, 1) - timedelta(days=1)
    
#     logger.info(f"Generating payroll for period: {start_date} to {end_date}")

#     for user in CustomUser.objects.filter(user_type='USER'):
#         logger.info(f"Processing user: {user.username}")
#         try:
#             with transaction.atomic():
#                 attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
#                 total_presents = attendance.filter(is_present=True).count()
#                 paid_leaves = 2  # Default paid leaves per month
#                 unpaid_leaves = (end_date - start_date).days + 1 - total_presents - paid_leaves
#                 unpaid_leaves = max(unpaid_leaves, 0)
#                 half_days = attendance.filter(is_half_day=True).count()
#                 lates = attendance.filter(is_late=True).count()

#                 logger.info(f"Attendance for {user.username}: Total Presents: {total_presents}, Unpaid leaves: {unpaid_leaves}, Half days: {half_days}, Lates: {lates}")

#                 try:
#                     salary, created = Salary.objects.get_or_create(
#                         user=user,
#                         month=start_date,
#                         defaults={
#                             'base_salary': user.base_salary,
#                             'commission_rate': user.commission_rate,
#                         }
#                     )
#                     logger.info(f"Salary {'created' if created else 'retrieved'} for {user.username}")
#                 except Exception as e:
#                     logger.error(f"Error creating/retrieving salary for {user.username}: {str(e)}")
#                     raise

#                 salary.paid_leaves = min(paid_leaves, 2)  # Max 2 paid leaves
#                 salary.unpaid_leaves = unpaid_leaves
#                 salary.half_days = half_days
#                 salary.lates = lates

#                 try:
#                     salary.save()
#                     logger.info(f"Salary saved for {user.username}")
#                 except Exception as e:
#                     logger.error(f"Error saving salary for {user.username}: {str(e)}")
#                     raise

#         except Exception as e:
#             logger.error(f"Error processing payroll for {user.username}: {str(e)}")

#     return Salary.objects.filter(month=start_date)

# class PayrollView(APIView):
#     def get(self, request):
#         end_date = request.query_params.get('end_date', date.today().strftime('%Y-%m-%d'))
#         start_date = request.query_params.get('start_date', (date.today().replace(day=1) - timedelta(days=1)).replace(day=1).strftime('%Y-%m-%d'))
        
#         try:
#             start_date = datetime.strptime(start_date, '%Y-%m-%d').date()
#             end_date = datetime.strptime(end_date, '%Y-%m-%d').date()
#         except ValueError:
#             return Response({'error': 'Invalid date format. Use YYYY-MM-DD.'}, status=status.HTTP_400_BAD_REQUEST)
        
#         user = request.user
#         attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
        
#         total_days = (end_date - start_date).days + 1
#         present_days = attendance.filter(is_present=True).count()
#         half_days = attendance.filter(is_half_day=True).count()
#         late_days = attendance.filter(is_late=True).count()
        
#         # Calculate salary based on attendance
#         base_salary = user.base_salary  # Assuming there's a base_salary field in the User model
#         daily_rate = base_salary / 30  # Assuming 30 days per month
        
#         deductions = (Decimal(late_days) * Decimal("0.1") + Decimal(half_days) * Decimal("0.5")) * Decimal(daily_rate)
#         actual_salary = base_salary - deductions
        
#         payroll_data = {
#             'user': user.username,
#             'start_date': start_date,
#             'end_date': end_date,
#             'total_days': total_days,
#             'present_days': present_days,
#             'half_days': half_days,
#             'late_days': late_days,
#             'base_salary': base_salary,
#             'deductions': deductions,
#             'actual_salary': actual_salary
#         }
#         print(payroll_data)
#         return Response(payroll_data)

# class GeneratePayrollView(APIView):
#     def post(self, request):
#         year = request.data.get('year')
#         month = request.data.get('month')
        
#         if not year or not month:
#             return Response({'error': 'Year and month are required'}, status=status.HTTP_400_BAD_REQUEST)
        
#         try:
#             generate_monthly_payroll(int(year), int(month))
#             return Response({'message': 'Payroll generated successfully'}, status=status.HTTP_200_OK)
#         except Exception as e:
#             return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)



# def generate_monthly_payroll(year, month):
#     start_date = date(year, month, 1)
#     if month == 12:
#         end_date = date(year + 1, 1, 1) - timedelta(days=1)
#     else:
#         end_date = date(year, month + 1, 1) - timedelta(days=1)
    
#     logger.info(f"Generating payroll for period: {start_date} to {end_date}")

#     for user in CustomUser.objects.filter(user_type='USER'):
#         logger.info(f"Processing user: {user.username}")
#         try:
#             with transaction.atomic():
#                 attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
#                 total_presents = attendance.filter(is_present=True).count()
#                 paid_leaves = 2  # Default paid leaves per month
#                 unpaid_leaves = (end_date - start_date).days + 1 - total_presents - paid_leaves
#                 unpaid_leaves = max(unpaid_leaves, 0)
#                 half_days = attendance.filter(is_half_day=True).count()
#                 lates = attendance.filter(is_late=True).count()

#                 logger.info(f"Attendance for {user.username}: Total Presents: {total_presents}, Unpaid leaves: {unpaid_leaves}, Half days: {half_days}, Lates: {lates}")

#                 salary, created = Salary.objects.update_or_create(
#                     user=user,
#                     month=start_date,
#                     defaults={
#                         'base_salary': user.base_salary,
#                         'commission_rate': user.commission_rate,
#                         'paid_leaves': min(paid_leaves, 2),
#                         'unpaid_leaves': unpaid_leaves,
#                         'half_days': half_days,
#                         'lates': lates,
#                     }
#                 )
                
#                 salary.calculate_total_salary()
#                 salary.save()

#         except Exception as e:
#             logger.error(f"Error processing payroll for {user.username}: {str(e)}")

#     return Salary.objects.filter(month=start_date)

# class PayrollView(APIView):
#     def get(self, request):
#         start_date = request.query_params.get('start_date')
#         end_date = request.query_params.get('end_date')
        
#         if not start_date or not end_date:
#             return Response({'error': 'Start date and end date are required'}, status=status.HTTP_400_BAD_REQUEST)
        
#         salaries = Salary.objects.filter(month__range=[start_date, end_date])
#         serializer = SalarySerializer(salaries, many=True)
#         logger.info(f"Payroll data fetched: {json.dumps(serializer.data, default=str)}")
#         return Response(serializer.data)

# class GeneratePayrollView(APIView):
#     def post(self, request):
#         year = request.data.get('year')
#         month = request.data.get('month')
        
#         if not year or not month:
#             return Response({'error': 'Year and month are required'}, status=status.HTTP_400_BAD_REQUEST)
        
#         try:
#             generated_salaries = generate_monthly_payroll(int(year), int(month))
#             serializer = SalarySerializer(generated_salaries, many=True)
#             logger.info(f"Generated payroll data: {json.dumps(serializer.data, default=str)}")
#             return Response(serializer.data, status=status.HTTP_200_OK)
#         except Exception as e:
#             logger.error(f"Error generating payroll: {str(e)}")
#             return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


def generate_monthly_payroll(year, month):
    start_date = date(year, month, 1)
    if month == 12:
        end_date = date(year + 1, 1, 1) - timedelta(days=1)
    else:
        end_date = date(year, month + 1, 1) - timedelta(days=1)
    
    logger.info(f"Generating payroll for period: {start_date} to {end_date}")

    for user in CustomUser.objects.filter(user_type='USER'):
        logger.info(f"Processing user: {user.username}")
        try:
            with transaction.atomic():
                attendance = Attendance.objects.filter(user=user, date__range=[start_date, end_date])
                total_presents = attendance.filter(is_present=True).count()
                paid_leaves = 2  # Default paid leaves per month
                unpaid_leaves = (end_date - start_date).days + 1 - total_presents - paid_leaves
                unpaid_leaves = max(unpaid_leaves, 0)
                half_days = attendance.filter(is_half_day=True).count()
                lates = attendance.filter(is_late=True).count()

                logger.info(f"Attendance for {user.username}: Total Presents: {total_presents}, Unpaid leaves: {unpaid_leaves}, Half days: {half_days}, Lates: {lates}")

                # Calculate deductions
                daily_rate = user.base_salary / 30  # Assuming 30 days per month
                unpaid_leave_deduction = unpaid_leaves * daily_rate
                half_day_deduction = half_days * (daily_rate / 2)
                late_deduction = lates * (daily_rate * 0.1)  # 10% of daily rate for each late

                total_deductions = unpaid_leave_deduction + half_day_deduction + late_deduction

                salary, created = Salary.objects.update_or_create(
                    user=user,
                    month=start_date,
                    defaults={
                        'base_salary': user.base_salary,
                        'commission_rate': user.commission_rate,
                        'paid_leaves': min(paid_leaves, 2),
                        'unpaid_leaves': unpaid_leaves,
                        'half_days': half_days,
                        'lates': lates,
                        'unpaid_leave_deduction': unpaid_leave_deduction,
                        'half_day_deduction': half_day_deduction,
                        'late_deduction': late_deduction,
                        'total_deductions': total_deductions,
                    }
                )
                
                salary.calculate_total_salary()
                salary.save()

        except Exception as e:
            logger.error(f"Error processing payroll for {user.username}: {str(e)}")

    return Salary.objects.filter(month=start_date)

class PayrollView(APIView):
    def get(self, request):
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')
        
        if not start_date or not end_date:
            return Response({'error': 'Start date and end date are required'}, status=status.HTTP_400_BAD_REQUEST)
        
        salaries = Salary.objects.filter(month__range=[start_date, end_date])
        serializer = SalarySerializer(salaries, many=True)
        logger.info(f"Payroll data fetched: {json.dumps(serializer.data, default=str)}")
        return Response(serializer.data)

class GeneratePayrollView(APIView):
    def post(self, request):
        year = request.data.get('year')
        month = request.data.get('month')
        
        if not year or not month:
            return Response({'error': 'Year and month are required'}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            generated_salaries = generate_monthly_payroll(int(year), int(month))
            serializer = SalarySerializer(generated_salaries, many=True)
            logger.info(f"Generated payroll data: {json.dumps(serializer.data, default=str)}")
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Error generating payroll: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class UserSalaryViewSet(ModelViewSet):
    queryset = CustomUser.objects.filter(user_type='USER')
    serializer_class = UserSalarySerializer
    # permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return CustomUser.objects.filter(user_type='USER')


@api_view(["GET"])
def getUserTypeUsers(request):
    users = CustomUser.objects.filter(user_type='USER')
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)

from decimal import Decimal

class NotificationView(APIView):
    def get(self, request):
        notifications = []
        current_date = timezone.now().date()
        
        for doc in AgencyDocument.objects.all():
            # Payment notification
            if (current_date - doc.eta).days <= 10:
                total_received = sum(
                    Decimal(receiving.amount_received)
                    for receiving in doc.receivings.all()
                )
                if total_received < Decimal(doc.sale_price) * Decimal("0.50"):
                    notifications.append({
                        "type": "payment",
                        "agency_document_id": doc.id,
                        "message": f"Customer has not paid at least 50% of the amount for document {doc.id}",
                        "days_since_eta": (current_date - doc.eta).days
                    })
            
            # Vessel application notification
            if doc.vessel_status == "NOT APPLIED":
                buying_date = doc.created_at.date()  # Assuming there's a created_at field, adjust if necessary
                days_since_buying = (current_date - buying_date).days
                if days_since_buying > 15:
                    notifications.append({
                        "type": "vessel_application",
                        "agency_document_id": doc.id,
                        "message": f"Vessel application not submitted for document {doc.id}. It has been {days_since_buying} days since purchase.",
                        "days_since_purchase": days_since_buying
                    })
            elif doc.vessel_status == "APPLIED":
                vessel_info = {
                    "type": doc.vessel_type,
                    "number": doc.vessel_number
                }
                notifications.append({
                    "type": "vessel_info",
                    "agency_document_id": doc.id,
                    "message": f"Vessel applied for document {doc.id}",
                    "vessel_info": vessel_info
                })

        return Response(notifications)
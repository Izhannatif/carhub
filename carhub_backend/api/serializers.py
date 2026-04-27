from rest_framework import serializers
from .models import (
    CustomUser,
    Buyer,
    AuctionHouse,
    FreightCharge,
    ServiceCharge,
    AgentBuyerAssignment,
    AgencyDocument,
    ApplicantReceiving,
    AdminAgencyDocument,
    SurrenderedUnit,
    ApplicantPayable,
    Expense,
    Salary,
    Attendance
)
from django.contrib.auth import get_user_model
from django.db.models import Sum
from decimal import Decimal


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ["id", "username", "email", "user_type", "is_active", 'position','base_salary','commission_rate']


class CreateUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ["username", "email", "password", "user_type"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = CustomUser.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user


class BuyerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Buyer
        fields = ["id", "name", "email", "phone_number", "country", 'address']


class CreateBuyerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Buyer
        fields = ["name", "email", "phone_number", "country"]

    def create(self, validated_data):
        buyer = Buyer.objects.create(**validated_data)
        buyer.save()
        return buyer


class AuctionHouseSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuctionHouse
        fields = "__all__"


class ServiceChargeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceCharge
        fields = "__all__"


class FreightChargeSerializer(serializers.ModelSerializer):
    class Meta:
        model = FreightCharge
        fields = "__all__"


class AgentBuyerAssignmentSerializer(serializers.ModelSerializer):
    user = serializers.SlugRelatedField(
        queryset=get_user_model().objects.filter(
            user_type="USER"
        ),  # Filter by user_type='USER' (agents)
        slug_field="username",
    )
    buyer = serializers.SlugRelatedField(
        queryset=Buyer.objects.all(), slug_field="name"
    )
    agent_username = serializers.CharField(source="user.username", read_only=True)
    agent_id = serializers.CharField(source="user.id", read_only=True)
    buyer_name = serializers.CharField(source="buyer.name", read_only=True)
    buyer_id = serializers.PrimaryKeyRelatedField(source="buyer.id", read_only=True)
    buyer_number = serializers.PrimaryKeyRelatedField(source="buyer.phone_number", read_only=True)
    buyer_email = serializers.PrimaryKeyRelatedField(source="buyer.email", read_only=True)
    # buyer_country = serializers.PrimaryKeyRelatedField(source="buyer.country", read_only=True)



    class Meta:
        model = AgentBuyerAssignment
        fields = [
            "id",
            "user",
            "agent_username",
            "buyer",
            "buyer_name",
            "created_at",
            "buyer_id",
            "agent_id",
            "buyer_number",
            "buyer_email",
            # "buyer_country",
        ]
        read_only_fields = ["id", "created_at"]


class AgentBuyerAssignmentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AgentBuyerAssignment
        fields = ["user", "buyer"]


class AgencyDocumentSerializer(serializers.ModelSerializer):
    # Adding related fields to the serializer to show their names in the response
    agency_name = serializers.CharField(source="agency.username", read_only=True)
    agent_name = serializers.CharField(source="agent.username", read_only=True)
    auction_house_name = serializers.CharField(
        source="auction_house.name", read_only=True
    )
    buyer_name = serializers.CharField(source="buyer.name", read_only=True)
    is_surrendered = serializers.BooleanField(read_only=True)
    class Meta:
        model = AgencyDocument
        fields = [
            "id",
            "created_at",
            "agency",
            "agent",
            "buyer",
            "vehicle_name",
            "buying_price",
            "total_cost",
            "profit_loss",
            "service_charge_amount",
            "etd",
            "eta",
            "auction_house",
            "port",
            "vessel_status",
            "vessel_type",
            "vessel_number",
            "chassis",
            "color",
            "model",
            "year",
            "mileage",
            "engine",
            "bl_number",
            "dhl_charges",
            "repairing_charges",
            "auction_charges",
            "storage_charges",
            "a2b_charges",
            "inland_transportation",
            "sale_price",
            "cubic_meters",
            "freight_charges",
            "ec",
            "as_doc",
            "bl",
            "psi",
            "dhl",
            "ky",
            "co",
            "pc",
            "agency_name",
            "agent_name",
            "auction_house_name",
            "buyer_name",
            "service_charge_amount",
            "is_surrendered",
        ]
        read_only_fields = (
            "agency_name",
            "agent_name",
            "auction_house_name",
            "buyer_name",
            "service_charge_amount",
        )


class ApplicantReceivingSerializer(serializers.ModelSerializer):
    buyer = serializers.CharField(source="agency_document.buyer.name", read_only=True)
    vehicle_name = serializers.CharField(
        source="agency_document.vehicle_name", read_only=True
    )
    chassis = serializers.CharField(source="agency_document.chassis", read_only=True)
    sale_price = serializers.DecimalField(
        source="agency_document.sale_price",
        max_digits=15,
        decimal_places=2,
        read_only=True,
    )

    class Meta:
        model = ApplicantReceiving
        fields = [
            "id",
            "agency_document",
            "amount_received",
            "date_of_receiving",
            "total_percentage_received",
            "remaining_amount",
            "buyer",
            "vehicle_name",
            "chassis",
            "sale_price",
            "is_fully_paid",
        ]


class CreateApplicantReceivingSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApplicantReceiving
        fields = ["agency_document", "amount_received", "date_of_receiving"]

    def validate(self, data):
        applicant = data.get("agency_document")
        if (
            not applicant
            or not hasattr(applicant, "sale_price")
            or applicant.sale_price == 0
        ):
            raise serializers.ValidationError(
                "Invalid or missing sale price for the selected document."
            )

        amount = data.get("amount_received")
        total_amount_received = ApplicantReceiving.objects.filter(
            agency_document=applicant
        ).aggregate(Sum("amount_received"))["amount_received__sum"] or Decimal("0.00")
        total_amount_received += amount

        total_percentage = (total_amount_received / Decimal(applicant.sale_price)) * 100
        if total_percentage > 100:
            raise serializers.ValidationError("Total percentage received exceeds 100%.")

        return data


class GroupedApplicantReceivingSerializer(serializers.Serializer):
    agency_document = serializers.IntegerField()
    buyer = serializers.SerializerMethodField()
    vehicle_name = serializers.SerializerMethodField()
    chassis = serializers.SerializerMethodField()
    sale_price = serializers.SerializerMethodField()
    total_percentage_received = serializers.SerializerMethodField()
    remaining_amount = serializers.SerializerMethodField()
    is_fully_paid = serializers.SerializerMethodField()
    receivings = serializers.SerializerMethodField()
    
    
    def get_buyer(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        return agency_document.buyer.name

    def get_vehicle_name(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        return agency_document.vehicle_name

    def get_chassis(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        return agency_document.chassis

    def get_sale_price(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        return agency_document.sale_price

    def get_total_percentage_received(self, obj):
        receivings = ApplicantReceiving.objects.filter(
            agency_document=obj["agency_document"]
        )
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        sale_price = agency_document.sale_price

        # Calculate total amount received
        total_amount_received = (
            receivings.aggregate(Sum("amount_received"))["amount_received__sum"] or 0
        )
        print(total_amount_received)
        # Calculate percentage
        total_percentage = (
            (total_amount_received / sale_price) * 100 if sale_price > 0 else 0
        )
        return round(total_percentage, 2)

    def get_is_fully_paid(self, obj):
        receivings = ApplicantReceiving.objects.filter(
            agency_document=obj["agency_document"]
        )
        total_amount_received = (
            receivings.aggregate(Sum("amount_received"))["amount_received__sum"] or 0
        )
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        sale_price = agency_document.sale_price

        # Determine if the total amount received is equal to or greater than the sale price
        return total_amount_received >= sale_price

    def get_remaining_amount(self, obj):
        receivings = ApplicantReceiving.objects.filter(
            agency_document=obj["agency_document"]
        )
        total_amount_received = (
            receivings.aggregate(Sum("amount_received"))["amount_received__sum"] or 0
        )
        agency_document = AgencyDocument.objects.get(id=obj["agency_document"])
        sale_price = agency_document.sale_price

        # Calculate remaining amount
        remaining_amount = sale_price - total_amount_received
        return round(remaining_amount, 2)

    def get_receivings(self, obj):
        receivings = ApplicantReceiving.objects.filter(
            agency_document=obj["agency_document"]
        )

        return [
            {
                "id": receiving.id,
                "amount_received": receiving.amount_received,
                "date_of_receiving": receiving.date_of_receiving,
            }
            for receiving in receivings
        ]


class AdminAgencyDocumentSerializer(serializers.ModelSerializer):
    # Fields from the original document
    agency_name = serializers.CharField(source='original_document.agency.username', read_only=True)
    agent_name = serializers.CharField(source='original_document.agent.username', read_only=True)
    auction_house_name = serializers.CharField(source='original_document.auction_house.name', read_only=True)
    buyer_name = serializers.CharField(source='original_document.buyer.name', read_only=True)
    vehicle_name = serializers.CharField(source='original_document.vehicle_name', read_only=True)
    chassis = serializers.CharField(source='original_document.chassis', read_only=True)
    port = serializers.CharField(source='original_document.port', read_only=True)
    vessel_status = serializers.CharField(source='original_document.vessel_status', read_only=True)
    vessel_type = serializers.CharField(source='original_document.vessel_type', read_only=True)
    vessel_number = serializers.CharField(source='original_document.vessel_number', read_only=True)
    color = serializers.CharField(source='original_document.color', read_only=True)
    model = serializers.CharField(source='original_document.model', read_only=True)
    year = serializers.IntegerField(source='original_document.year', read_only=True)
    mileage = serializers.IntegerField(source='original_document.mileage', read_only=True)
    engine = serializers.CharField(source='original_document.engine', read_only=True)
    bl_number = serializers.CharField(source='original_document.bl_number', read_only=True)
    auction_charges = serializers.DecimalField(source='original_document.auction_charges', max_digits=15, decimal_places=2, read_only=True)
    freight_charges = serializers.DecimalField(source='original_document.freight_charges', max_digits=15, decimal_places=2, read_only=True)
    service_charge_amount = serializers.DecimalField(source='original_document.service_charge_amount', max_digits=15, decimal_places=2, read_only=True)
    etd = serializers.DateField(source='original_document.etd', read_only=True)
    eta = serializers.DateField(source='original_document.eta', read_only=True)

    class Meta:
        model = AdminAgencyDocument
        fields = [
            'id', 'original_document', 'agency_name', 'agent_name', 'auction_house_name', 'buyer_name',
            'vehicle_name', 'chassis', 'port', 'vessel_status', 'vessel_type', 'vessel_number',
            'color', 'model', 'year', 'mileage', 'engine', 'bl_number', 'etd', 'eta',
            'buying_price', 'auction_charges', 'storage_charges', 'a2b_charges', 'dhl_charges',
            'inland_transportation', 'repairing_charges', 'freight_charges', 'service_charge_amount',
            'sale_price', 'cubic_meters', 'total_cost', 'profit_loss', 
            # 'agency_document_id'
        ]
        read_only_fields = [
            'agency_name', 'agent_name', 'auction_house_name', 'buyer_name', 'vehicle_name',
            'chassis', 'port', 'vessel_status', 'vessel_type', 'vessel_number', 'color',
            'model', 'year', 'mileage', 'engine', 'bl_number', 'etd', 'eta', 'auction_charges',
            'freight_charges', 'service_charge_amount', 'total_cost', 'profit_loss'
        ]

    def create(self, validated_data):
        original_document = validated_data.pop('original_document')
        admin_document = AdminAgencyDocument.objects.create(original_document=original_document, **validated_data)
        return admin_document

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        representation['total_cost'] = instance.total_cost
        representation['profit_loss'] = instance.profit_loss
        return representation


class ApplicantPayableSerializer(serializers.ModelSerializer):
    buyer = serializers.CharField(source='agency_document.buyer.name', read_only=True)
    vehicle_name = serializers.CharField(source='agency_document.vehicle_name', read_only=True)
    chassis = serializers.CharField(source='agency_document.chassis', read_only=True)

    class Meta:
        model = ApplicantPayable
        fields = [
            'id', 'agency_document', 'date_of_payment', 'amount_paid',
            'reason', 'company_document', 'buyer', 'vehicle_name', 'chassis'
        ]

class CreateApplicantPayableSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApplicantPayable
        fields = ['agency_document', 'date_of_payment', 'amount_paid', 'reason', 'company_document']
        
        
class GroupedApplicantPayableSerializer(serializers.Serializer):
    agency_document = serializers.IntegerField()
    buyer = serializers.SerializerMethodField()
    vehicle_name = serializers.SerializerMethodField()
    chassis = serializers.SerializerMethodField()
    total_amount_paid = serializers.SerializerMethodField()
    payables = serializers.SerializerMethodField()
    total_amount_received = serializers.SerializerMethodField()

    def get_total_amount_received(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj['agency_document'])
        total_received = agency_document.receivings.aggregate(Sum('amount_received'))['amount_received__sum'] or Decimal('0.00')
        return round(total_received, 2)
    
    def get_buyer(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj['agency_document'])
        return agency_document.buyer.name

    def get_vehicle_name(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj['agency_document'])
        return agency_document.vehicle_name

    def get_chassis(self, obj):
        agency_document = AgencyDocument.objects.get(id=obj['agency_document'])
        return agency_document.chassis

    def get_total_amount_paid(self, obj):
        payables = ApplicantPayable.objects.filter(agency_document=obj['agency_document'])
        total_amount = payables.aggregate(Sum('amount_paid'))['amount_paid__sum'] or Decimal('0.00')
        return round(total_amount, 2)

    def get_payables(self, obj):
        payables = ApplicantPayable.objects.filter(agency_document=obj['agency_document'])
        return [
            {
                'id': payable.id,
                'amount_paid': payable.amount_paid,
                'date_of_payment': payable.date_of_payment,
                'reason': payable.reason
            }
            for payable in payables
        ]
        
        
class SurrenderedUnitSerializer(serializers.ModelSerializer):
    vehicle_name = serializers.CharField(source='agency_document.vehicle_name', read_only=True)
    chassis = serializers.CharField(source='agency_document.chassis', read_only=True)
    buyer = serializers.CharField(source='agency_document.buyer.name', read_only=True)

    class Meta:
        model = SurrenderedUnit
        fields = ['id', 'agency_document', 'surrender_date', 'notes', 'vehicle_name', 'chassis', 'buyer']
        
        
class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = '__all__'


class IncomeExpenseSummarySerializer(serializers.Serializer):
    start_date = serializers.DateField()
    end_date = serializers.DateField()
    total_income = serializers.DecimalField(max_digits=15, decimal_places=2)
    total_expense = serializers.DecimalField(max_digits=15, decimal_places=2)
    net_profit = serializers.DecimalField(max_digits=15, decimal_places=2)
    income_breakdown = serializers.ListField(child=serializers.DictField())
    expense_breakdown = serializers.ListField(child=serializers.DictField())
    payable_breakdown = serializers.ListField(child=serializers.DictField())
    

class SalarySerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Salary
        fields = '__all__'

class AttendanceSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Attendance
        fields = ['id', 'user', 'user_name', 'date', 'clock_in', 'clock_out', 'is_present', 'is_late', 'is_half_day', 'location']
        read_only_fields = ['is_present', 'is_late', 'is_half_day']


class UserSalarySerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'position', 'base_salary', 'commission_rate']

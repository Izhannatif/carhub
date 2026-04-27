from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models
from django_countries.fields import CountryField
from django.utils import timezone
from decimal import Decimal
from datetime import timedelta
from django.utils.timezone import now
from django.core.exceptions import ValidationError
from django.db.models import Sum
from django.dispatch import receiver
from django.db.models.signals import post_save
# Currency Choices
CURRENCY_CHOICES = [
    ("PKR", "Pakistani Rupee"),
    ("USD", "US Dollar"),
    ("JPY", "Japanese Yen"),
    ("EUR", "Euro"),
    ("GBP", "British Pound"),
    ("AED", "UAE Dirham"),
]


class UserManager(BaseUserManager):
    use_in_migrations = True

    def create_user(self, username, email=None, password=None, **extra_fields):
        """
        Create and return a regular user.
        """
        if not username:
            raise ValueError("The Username must be set")
        extra_fields.setdefault("is_staff", False)
        extra_fields.setdefault("is_superuser", False)
        return self._create_user(username, email, password, **extra_fields)

    def create_superuser(self, username, email=None, password=None, **extra_fields):
        """
        Create and return a superuser.
        """
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self._create_user(username, email, password, **extra_fields)

    def _create_user(self, username, email, password, **extra_fields):
        if email:
            email = self.normalize_email(email)
        user = self.model(username=username, email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user


# Custom user model
class CustomUser(AbstractUser):
    USER_TYPE_CHOICES = (
        ("USER", "Company Agent"),
        ("AGENCY", "Agency"),
        ("ADMIN", "Company Admin"),
    )
    user_type = models.CharField(
        max_length=10, choices=USER_TYPE_CHOICES, default="USER"
    )
    position = models.CharField(max_length=100, null=True, blank=True)
    base_salary = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    commission_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0, help_text="Commission rate per unit sold")
    
    objects = UserManager()  # Attach the custom manager


class Buyer(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=15)
    country = CountryField(blank_label="(Select Country)")  # Uses django-countries
    address = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name


class AuctionHouse(models.Model):
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default="PKR")
    name = models.CharField(max_length=255, unique=True)
    tax_percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0.00,
        help_text="Tax percentage for the auction",
    )
    amount = models.DecimalField(max_digits=15, decimal_places=2)

    def __str__(self):
        return self.name


class ServiceCharge(models.Model):
    currency = models.CharField(
        max_length=3, choices=CURRENCY_CHOICES, default="PKR"
    )  # Dropdown for currencies
    min_price = models.DecimalField(max_digits=15, decimal_places=2)
    max_price = models.DecimalField(max_digits=15, decimal_places=2)
    amount = models.DecimalField(max_digits=15, decimal_places=2)

    def __str__(self):
        return f"{self.min_price} - {self.max_price}: {self.amount}"


class FreightCharge(models.Model):
    per_cubic_meter = models.DecimalField(
        max_digits=15, decimal_places=2, help_text="Charge per cubic meter"
    )
    currency = models.CharField(max_length=3, choices=CURRENCY_CHOICES, default="PKR")

    def __str__(self):
        return f"{self.currency} {self.per_cubic_meter}/m³"


class AgentBuyerAssignment(models.Model):
    user = models.ForeignKey(
        CustomUser, on_delete=models.CASCADE, limit_choices_to={"user_type": "USER"}
    )  # Only agents (user_type='USER')
    buyer = models.ForeignKey(Buyer, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "buyer")  # Ensure no duplicate assignments

    def __str__(self):
        return f"{self.user.username} - {self.buyer.name}"


class AgencyDocument(models.Model):
    # Agency Dropdown
    agency = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        limit_choices_to={"user_type": "AGENCY"},
        related_name="assigned_agency",
        help_text="Select the agency responsible for this document.",
    )

    # Applicant Dropdown (Buyer)
    agent = models.ForeignKey(
        CustomUser,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_agent",
        limit_choices_to={"user_type": "USER"},
        help_text="Select the Company Agent.",
    )

    # Auction House
    auction_house = models.ForeignKey(
        AuctionHouse,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        help_text="Select the auction house.",
    )
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True,editable=True)
    # Port Information
    port = models.CharField(
        max_length=255, help_text="Port of loading or unloading.", null=True, blank=True
    )

    # Vessel Information
    VESSEL_STATUS_CHOICES = (
        ("APPLIED", "applied"),
        ("NOT APPLIED", "not applied"),
    )
    VESSEL_TYPE_CHOICES = (
        ("RORO", "roro"),
        ("CONTAINER", "container"),
    )
    vessel_status = models.CharField(
        max_length=15,
        choices=VESSEL_STATUS_CHOICES,
        default="NOT APPLIED",
        null=True,
        blank=True,
        help_text="Vessel Status",
    )
    vessel_type = models.CharField(
        max_length=15,
        choices=VESSEL_TYPE_CHOICES,
        null=True,
        blank=True,
        help_text="Vessel Type",
    )
    vessel_number = models.CharField(
        max_length=255, help_text="Vessel Number", null=True, blank=True
    )

    # BL Information
    bl_number = models.CharField(
        max_length=255, help_text="BL Number", null=True, blank=True
    )

    # Company Agent (User)
    buyer = models.ForeignKey(
        Buyer,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        help_text="Select the Buyer.",
    )

    # Vehicle Details
    chassis = models.CharField(
        max_length=255, help_text="Enter Vehicle's Chasis Number", null=True, blank=True
    )
    vehicle_name = models.CharField(
        max_length=255,
        help_text="Name or description of the vehicle.",
        null=True,
        blank=True,
    )
    color = models.CharField(
        max_length=50, help_text="Vehicle color.", null=True, blank=True
    )
    engine = models.CharField(
        max_length=50, help_text="Engine CC.", null=True, blank=True
    )
    model = models.CharField(
        max_length=100, help_text="Vehicle model.", null=True, blank=True
    )
    year = models.PositiveIntegerField(
        help_text="Year of manufacture.", null=True, blank=True
    )
    mileage = models.PositiveIntegerField(
        help_text="Mileage in KM.", null=True, blank=True
    )

    # Charges and Costs
    buying_price = models.DecimalField(max_digits=15, decimal_places=2)
    auction_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False
    )  # Auto-calculated
    storage_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    a2b_charges = models.DecimalField(
        max_digits=15, decimal_places=2, help_text="AM Charges", blank=True, null=True
    )
    dhl_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    inland_transportation = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    repairing_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    sale_price = models.DecimalField(max_digits=15, decimal_places=2)
    cubic_meters = models.DecimalField(
        max_digits=10, decimal_places=2, help_text="Cubic meters of the vehicle."
    )
    freight_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False
    )  # Auto-calculated

    # Additional Information
    etd = models.DateField(help_text="Estimated Time of Departure")
    eta = models.DateField(help_text="Estimated Time of Arrival")

    # Auto-Calculated Fields
    total_cost = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False
    )
    profit_loss = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False
    )

    # Document Uploads
    ec = models.FileField(upload_to="documents/ec", blank=True, null=True)
    as_doc = models.FileField(upload_to="documents/as", blank=True, null=True)
    bl = models.FileField(upload_to="documents/bl", blank=True, null=True)
    psi = models.FileField(upload_to="documents/psi", blank=True, null=True)
    dhl = models.FileField(upload_to="documents/dhl", blank=True, null=True)
    ky = models.FileField(upload_to="documents/ky", blank=True, null=True)
    co = models.FileField(upload_to="documents/co", blank=True, null=True)
    pc = models.FileField(upload_to="documents/pc", blank=True, null=True)
    is_surrendered = models.BooleanField(default=False, help_text="Indicates if the unit has been surrendered.")

    def mark_as_surrendered(self):
        if not self.is_surrendered:
            self.is_surrendered = True
            self.save()
            SurrenderedUnit.objects.create(agency_document=self)
    @property
    def total_received(self):
        return sum(Decimal(receiving.amount_received) for receiving in self.receivings.all())

    @property
    def is_fully_paid(self):
        return self.total_received >= self.sale_price
    
    @property
    def service_charge_amount(self):
        service_charge = ServiceCharge.objects.filter(
            min_price__lte=self.buying_price, max_price__gte=self.buying_price
        ).first()
        return service_charge.amount if service_charge else 0

    def save(self, *args, **kwargs):
        # Calculate auction charges
        if self.auction_house:
            self.auction_charges = (
                self.buying_price * self.auction_house.tax_percentage / 100
            ) + self.auction_house.amount
        # Calculate service charges

        # Calculate freight charges
        freight_charge = FreightCharge.objects.first()  # Assuming a single freight rate
        if freight_charge:
            self.freight_charges = self.cubic_meters * freight_charge.per_cubic_meter

        # Calculate total cost and profit/loss
        storage_charges = self.storage_charges or 0
        a2b_charges = self.a2b_charges or 0
        inland_transportation = self.inland_transportation or 0
        repairing_charges = self.repairing_charges or 0
        dhl_charges = self.dhl_charges or 0
        
        self.total_cost = (
            self.buying_price
            + self.auction_charges
            + storage_charges
            + a2b_charges
            + inland_transportation
            + self.freight_charges
            + self.service_charge_amount
            + repairing_charges
            + dhl_charges
        )
        self.profit_loss = self.sale_price - self.total_cost

        super().save(*args, **kwargs)


class AdminAgencyDocument(models.Model):
    original_document = models.OneToOneField(
        AgencyDocument, on_delete=models.CASCADE, related_name="admin_record"
    )
    buying_price = models.DecimalField(max_digits=15, decimal_places=2)
    storage_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    a2b_charges = models.DecimalField(
        max_digits=15, decimal_places=2, help_text="AM Charges", blank=True, null=True
    )
    dhl_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    inland_transportation = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    repairing_charges = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, null=True
    )
    sale_price = models.DecimalField(max_digits=15, decimal_places=2)
    cubic_meters = models.DecimalField(
        max_digits=10, decimal_places=2, help_text="Cubic meters of the vehicle."
    )
    total_cost = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False, null=True
    )
    profit_loss = models.DecimalField(
        max_digits=15, decimal_places=2, blank=True, editable=False, null=True
    )

    def __str__(self):
        return f"Admin Record for {self.original_document}"

    def save(self, *args, **kwargs):
        # Copy auto-calculated charges from the original document
        self.auction_charges = self.original_document.auction_charges
        self.freight_charges = self.original_document.freight_charges
        self.service_charge_amount = self.original_document.service_charge_amount

        self.total_cost = (
            self.buying_price
            + self.auction_charges
            + (self.storage_charges or 0)
            + (self.a2b_charges or 0)
            + (self.dhl_charges or 0)
            + (self.inland_transportation or 0)
            + self.freight_charges
            + self.service_charge_amount
            + (self.repairing_charges or 0)
        )

        self.profit_loss = self.sale_price - self.total_cost
        super().save(*args, **kwargs)


class ApplicantReceiving(models.Model):
    agency_document = models.ForeignKey(
        AgencyDocument,
        on_delete=models.CASCADE,
        related_name="receivings",
        help_text="Select the Agency Document associated with this payment.",
    )
    date_of_receiving = models.DateField(help_text="Date of Receiving")
    amount_received = models.DecimalField(
        max_digits=15,
        decimal_places=0,
        help_text="Enter the amount received from the buyer.",
    )
    applicant_document = models.FileField(
        upload_to="documents/receiving_documents/applicant_document",
        blank=True,
        null=True,
    )
    company_document = models.FileField(
        upload_to="documents/receiving_documents/company_document",
        blank=True,
        null=True,
        help_text="Upload the company bank slip.",
    )
    remaining_amount = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        default=Decimal("0.00"),
        editable=False,
        help_text="Remaining amount to be paid.",
    )
    total_percentage_received = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=Decimal("0.00"),
        editable=False,
        help_text="Percentage of the total sale price received.",
    )
    is_fully_paid = models.BooleanField(
        default=False,
        editable=False,
        help_text="Indicates if the sale price is fully paid.",
    )

    def clean(self):
        """
        Custom validation to ensure the total percentage received does not exceed 100%.
        """
        # Calculate total received so far
        total_received = (
            sum(
                Decimal(receiving.amount_received)
                for receiving in self.agency_document.receivings.all()
            )
            + self.amount_received
        )

        # Check if total received exceeds the sale price
        if total_received > Decimal(self.agency_document.sale_price):
            raise ValidationError(
                "The total received amount cannot exceed the sale price."
            )

    def save(self, *args, **kwargs):
        self.full_clean()  # Ensures clean method is called before saving

        # Calculate total received so far
        total_received = (
            sum(
                Decimal(receiving.amount_received)
                for receiving in self.agency_document.receivings.all()
            )
            + self.amount_received
        )

        # Calculate remaining amount and percentage received
        self.remaining_amount = max(
            Decimal(self.agency_document.sale_price) - total_received, Decimal("0.00")
        )
        self.total_percentage_received = (
            (total_received / Decimal(self.agency_document.sale_price)) * Decimal("100")
            if self.agency_document.sale_price > 0
            else Decimal("0.00")
        )

        # Determine if fully paid
        self.is_fully_paid = self.remaining_amount == Decimal("0.00")

        # Check for notifications based on the 10-day payment rule
        if (
            now().date() - self.agency_document.eta
        ).days <= 10 and not self.is_fully_paid:
            if total_received < Decimal(self.agency_document.sale_price) * Decimal(
                "0.50"
            ):
                print("Notification: Customer has not paid at least 50% of the amount.")

        super().save(*args, **kwargs)

    def __str__(self):
        return f"Receiving for {self.agency_document} - Amount: {self.amount_received}"


class SurrenderedUnit(models.Model):
    agency_document = models.OneToOneField(
        AgencyDocument,
        on_delete=models.CASCADE,
        related_name='surrendered_unit',
        help_text="The Agency Document that has been fully paid and surrendered."
    )
    surrender_date = models.DateField(auto_now_add=True, help_text="Date when the unit was surrendered.")
    notes = models.TextField(blank=True, null=True, help_text="Any additional notes about the surrender.")

    def __str__(self):
        return f"Surrendered: {self.agency_document}"

@receiver(post_save, sender=ApplicantReceiving)
def check_full_payment(sender, instance, **kwargs):
    if instance.agency_document.is_fully_paid and not instance.agency_document.is_surrendered:
        instance.agency_document.mark_as_surrendered()
        
        

class ApplicantPayable(models.Model):
    agency_document = models.ForeignKey(
        AgencyDocument,
        on_delete=models.CASCADE,
        related_name='payables',
        help_text="Select the Agency Document associated with this refund/return."
    )
    date_of_payment = models.DateField(help_text="Date of Payment")
    amount_paid = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        help_text="Enter the amount paid to the buyer."
    )
    reason = models.TextField(help_text="Reason for the refund or return.")
    company_document = models.FileField(
        upload_to="documents/payable_documents/company_document",
        blank=True,
        null=True,
        help_text="Upload the company bank slip for the refund."
    )

    def clean(self):
        """
        Custom validation to ensure the refund amount doesn't exceed the total received amount.
        """
        total_received = sum(
            Decimal(receiving.amount_received)
            for receiving in self.agency_document.receivings.all()
        )
        total_refunded = sum(
            Decimal(payable.amount_paid)
            for payable in self.agency_document.payables.all()
        ) + self.amount_paid

        if total_refunded > total_received:
            raise ValidationError("The total refunded amount cannot exceed the total received amount.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Refund for {self.agency_document} - Amount: {self.amount_paid}"


class Salary(models.Model):
    user = models.ForeignKey(CustomUser,limit_choices_to={"user_type": "USER"}, on_delete=models.CASCADE, related_name='salaries')
    month = models.DateField()
    base_salary = models.DecimalField(max_digits=10, decimal_places=2)
    commission_rate = models.DecimalField(max_digits=10, decimal_places=2, help_text="Commission rate per unit sold")
    total_commission = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_salary = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    paid_leaves = models.PositiveIntegerField(default=0)
    unpaid_leaves = models.PositiveIntegerField(default=0)
    half_days = models.PositiveIntegerField(default=0)
    lates = models.PositiveIntegerField(default=0)
    punctuality_bonus = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    unpaid_leave_deduction = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    half_day_deduction = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    late_deduction = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_deductions = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    def calculate_commission(self):
        start_of_month = self.month.replace(day=1)
        end_of_month = (start_of_month + timezone.timedelta(days=32)).replace(day=1) - timezone.timedelta(days=1)
        
        sold_units = SurrenderedUnit.objects.filter(
            agency_document__agent=self.user,
            surrender_date__range=[start_of_month, end_of_month]
        ).count()
        
        self.total_commission = sold_units * self.commission_rate

    def calculate_deductions(self):
        daily_rate = self.base_salary / 30  # Assuming 30 days per month
        leave_deductions = (self.unpaid_leaves + (self.half_days // 2) + (self.lates // 3)) * daily_rate
        return leave_deductions

    def calculate_punctuality_bonus(self):
        if self.unpaid_leaves == 0 and self.half_days == 0 and self.lates == 0:
            self.punctuality_bonus = self.base_salary * Decimal('0.05')  # 5% bonus
        else:
            self.punctuality_bonus = 0

    def calculate_total_salary(self):
        self.calculate_commission()
        deductions = self.calculate_deductions()
        self.calculate_punctuality_bonus()
        self.total_salary = (self.base_salary + self.total_commission + self.punctuality_bonus) - self.total_deductions

    def save(self, *args, **kwargs):
        self.calculate_total_salary()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username}'s Salary for {self.month.strftime('%B %Y')}"

class Attendance(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='attendances')
    date = models.DateField()
    clock_in = models.TimeField(null=True, blank=True)
    clock_out = models.TimeField(null=True, blank=True)
    is_present = models.BooleanField(default=False)
    is_late = models.BooleanField(default=False)
    is_half_day = models.BooleanField(default=False)
    location = models.CharField(max_length=255, null=True, blank=True)

    class Meta:
        unique_together = ('user', 'date')

    def __str__(self):
        return f"{self.user.username}'s Attendance on {self.date}"


    
class Expense(models.Model):
    EXPENSE_CATEGORIES = [
        ('OFFICE', 'Office Expenses'),
        ('TRAVEL', 'Travel Expenses'),
        ('SALARY', 'Salary'),
        ('MARKETING', 'Marketing'),
        ('MISC', 'Miscellaneous'),
    ]

    date = models.DateField(help_text="Date of the expense")
    amount = models.DecimalField(max_digits=15, decimal_places=2, help_text="Amount of the expense")
    category = models.CharField(max_length=20, choices=EXPENSE_CATEGORIES, help_text="Category of the expense")
    description = models.TextField(help_text="Description of the expense")
    receipt = models.FileField(upload_to="documents/expense_receipts", blank=True, null=True, help_text="Upload receipt if available")

    def clean(self):
        if self.amount <= 0:
            raise ValidationError("Expense amount must be greater than zero.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.category} - {self.amount} - {self.date}"
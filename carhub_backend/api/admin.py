from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser,Buyer,AuctionHouse,ServiceCharge,FreightCharge,AgentBuyerAssignment,ApplicantReceiving,AdminAgencyDocument,ApplicantPayable,SurrenderedUnit,Expense,Salary,Attendance

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('user_type','position','base_salary','commission_rate')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        (None, {'fields': ('user_type','position','base_salary','commission_rate')}),
    )

admin.site.register(CustomUser, CustomUserAdmin)
# admin.site.register(Buyer)
@admin.register(Buyer)
class BuyerAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone_number', 'country','address')
    search_fields = ('name', 'email', 'phone_number')

@admin.register(AuctionHouse)
class AuctionHouseAdmin(admin.ModelAdmin):
    list_display = ('name', 'currency', 'amount')  # Columns to display in the admin list view
    search_fields = ('name',)  # Enable search by name
    list_filter = ('currency',)  # Enable filtering by currency

# ServiceCharge Admin
@admin.register(ServiceCharge)
class ServiceChargeAdmin(admin.ModelAdmin):
    list_display = ('amount' ,'min_price', 'max_price', 'currency' )  # Display fields
    list_filter = ('currency',)  # Filter by currency
    search_fields = ('min_price', 'max_price')  # Enable search by price range
    ordering = ('amount',)  # Order by minimum price

# FreightCharge Admin
admin.site.register(FreightCharge)
# class FreightChargeAdmin(admin.ModelAdmin):
#     list_display = ('min_price', 'max_price', 'currency', 'amount')  # Display fields
#     list_filter = ('currency',)  # Filter by currency
#     search_fields = ('min_price', 'max_price')  # Enable search by price range
#     ordering = ('min_price',)  # Order by minimum price
    
    
class AgentBuyerAssignmentAdmin(admin.ModelAdmin):
    list_display = ('user', 'buyer', 'created_at')
    search_fields = ('user__username', 'buyer__name')

admin.site.register(AgentBuyerAssignment, AgentBuyerAssignmentAdmin)






from django.contrib import admin
from .models import AgencyDocument

@admin.register(AgencyDocument)
class AgencyDocumentAdmin(admin.ModelAdmin):
    # Fields to display in the admin list view
    list_display = (
        'agency',
        'agent',
        'created_at',
        'auction_house',
        'port',
        'vessel_status',
        'vessel_type',
        'vessel_number',
        'vehicle_name',
        'color',
        'model',
        'year',
        'mileage',
        'buying_price',
        'sale_price',
        'service_charge_amount',
        'total_cost',
        'profit_loss',
        'etd',
        'eta',
    )
    
    # Fields to filter the list view
    list_filter = (
        'agency',
        'agent',
        'auction_house',
        'port',
        'year',
        'color',
        'etd',
        'eta',
    )
    
    # Fields to include in the search box
    search_fields = (
        'agency__username',
        'agent__username',
        'auction_house__name',
        'port',
        'vessel_status',
        'vehicle_name',
        'model',
        'color',
    )
    
    # Read-only fields for auto-calculated fields
    readonly_fields = (
        'auction_charges',
        'freight_charges',
        'service_charge_amount',
        'total_cost',
        'profit_loss',
        
    )
    
    # Fields to display in the detailed edit/add view
    fieldsets = (
        ("Agency and Buyer Details", {
            'fields': ('agency', 'agent', 'buyer','created_at')
        }),
        ("Vehicle Details", {
            'fields': ('chassis','vehicle_name', 'color', 'model', 'year', 'mileage')
        }),
        ("Port and Vessel Information", {
            'fields': ('port', 'vessel_status', 'vessel_type', 'vessel_number')
        }),
        ("Auction, Freight Charges and Service Charges", {
            'fields': (
                'auction_house', 'buying_price', 'auction_charges', 
                'service_charge_amount','repairing_charges',
                'storage_charges', 'a2b_charges', 'dhl_charges',
                'inland_transportation', 'cubic_meters', 'freight_charges',
            )
        }),
        ("Additional Details", {
            'fields': ('sale_price', 'total_cost', 'profit_loss', 'etd', 'eta')
        }),
        ("Documents", {
            'fields': ('ec', 'as_doc', 'bl', 'psi', 'dhl', 'ky', 'co', 'pc')
        }),
    )
    
    # Enable date hierarchy for easy navigation
    date_hierarchy = 'etd'

    

class ApplicantReceivableAdmin(admin.ModelAdmin):
    list_display = ('agency_document', 'amount_received','date_of_receiving','company_document','applicant_document')
    readonly_fields = ('remaining_amount', 'total_percentage_received', 'is_fully_paid')

admin.site.register(ApplicantReceiving, ApplicantReceivableAdmin)
admin.site.register(AdminAgencyDocument)


@admin.register(ApplicantPayable)
class ApplicantPayableAdmin(admin.ModelAdmin):
    list_display = ('id', 'agency_document', 'date_of_payment', 'amount_paid')
    list_filter = ('date_of_payment',)
    search_fields = ('agency_document__vehicle_name', 'agency_document__chassis')

@admin.register(SurrenderedUnit)
class SurrenderedUnitAdmin(admin.ModelAdmin):
    list_display = ('id', 'agency_document', 'surrender_date')
    list_filter = ('surrender_date',)
    search_fields = ('agency_document__vehicle_name', 'agency_document__chassis')
    
admin.site.register(Expense);
admin.site.register(Salary);
admin.site.register(Attendance);
export default {
  "code": "M24",
  "screens": [
    "S24-List",
    "S24-Form",
    "S24-Detail"
  ],
  "entity": "leases",
  "idPrefix": "LSE",
  "sheetTab": "Leases",
  "group": "leasing",
  "fields": [
    {
      "key": "mou",
      "label": "MOU-2026-0018",
      "type": "text",
      "required": false
    },
    {
      "key": "tenant",
      "label": "Tenant",
      "type": "text",
      "required": true
    },
    {
      "key": "screening_status",
      "label": "Screening Status",
      "type": "select",
      "required": false
    },
    {
      "key": "leasing_lead_owner",
      "label": "Leasing Lead Owner",
      "type": "text",
      "required": false
    },
    {
      "key": "mall_name",
      "label": "Mall Name",
      "type": "text",
      "required": false
    },
    {
      "key": "leasable_area",
      "label": "Leasable Area",
      "type": "number",
      "required": false
    },
    {
      "key": "occupancy",
      "label": "Occupancy",
      "type": "text",
      "required": false
    },
    {
      "key": "gop",
      "label": "GOP",
      "type": "text",
      "required": false
    },
    {
      "key": "cash_flow",
      "label": "Cash Flow",
      "type": "text",
      "required": false
    },
    {
      "key": "rental_unit",
      "label": "Rental Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "rent_price_m",
      "label": "Rent Price / m²",
      "type": "number",
      "required": false
    },
    {
      "key": "maintenance",
      "label": "Maintenance",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_status",
      "label": "Unit Status",
      "type": "select",
      "required": false
    },
    {
      "key": "tenant_2",
      "label": "Tenant",
      "type": "text",
      "required": false
    },
    {
      "key": "reservation_contract_date",
      "label": "Reservation / Contract Date",
      "type": "date",
      "required": false
    },
    {
      "key": "trade_name",
      "label": "Trade Name",
      "type": "text",
      "required": true
    },
    {
      "key": "permitted_use",
      "label": "Permitted Use",
      "type": "text",
      "required": false
    },
    {
      "key": "lease_term",
      "label": "Lease Term",
      "type": "text",
      "required": true
    },
    {
      "key": "handover_date",
      "label": "Handover Date",
      "type": "date",
      "required": false
    },
    {
      "key": "rent_commencement",
      "label": "Rent Commencement",
      "type": "text",
      "required": false
    },
    {
      "key": "fit_out_period",
      "label": "Fit-out Period",
      "type": "text",
      "required": false
    },
    {
      "key": "charges",
      "label": "Charges",
      "type": "text",
      "required": false
    },
    {
      "key": "status_workflow",
      "label": "Status Workflow",
      "type": "select",
      "required": false
    },
    {
      "key": "basic_rent",
      "label": "Basic Rent",
      "type": "text",
      "required": false
    },
    {
      "key": "percentage_rent",
      "label": "Percentage Rent",
      "type": "number",
      "required": false
    },
    {
      "key": "cafc",
      "label": "CAFC",
      "type": "text",
      "required": false
    },
    {
      "key": "utilities",
      "label": "Utilities",
      "type": "text",
      "required": false
    },
    {
      "key": "deposits",
      "label": "Deposits",
      "type": "text",
      "required": false
    },
    {
      "key": "guarantees",
      "label": "Guarantees",
      "type": "text",
      "required": false
    },
    {
      "key": "penalties",
      "label": "Penalties",
      "type": "text",
      "required": false
    },
    {
      "key": "damages",
      "label": "Damages",
      "type": "text",
      "required": false
    },
    {
      "key": "early_termination",
      "label": "Early Termination",
      "type": "text",
      "required": false
    },
    {
      "key": "vat",
      "label": "VAT",
      "type": "text",
      "required": false
    },
    {
      "key": "insurance",
      "label": "Insurance",
      "type": "text",
      "required": false
    },
    {
      "key": "licensing",
      "label": "Licensing",
      "type": "text",
      "required": false
    },
    {
      "key": "lease_start",
      "label": "Lease Start",
      "type": "text",
      "required": false
    },
    {
      "key": "lease_end",
      "label": "Lease End",
      "type": "text",
      "required": false
    },
    {
      "key": "escalation_annual",
      "label": "Escalation % (Annual)",
      "type": "number",
      "required": false
    },
    {
      "key": "security_deposit",
      "label": "Security Deposit",
      "type": "text",
      "required": false
    },
    {
      "key": "renewal_option",
      "label": "Renewal Option",
      "type": "text",
      "required": false
    },
    {
      "key": "penalty",
      "label": "Penalty",
      "type": "text",
      "required": false
    },
    {
      "key": "rent_due_day",
      "label": "Rent Due Day",
      "type": "text",
      "required": false
    },
    {
      "key": "payment_frequency",
      "label": "Payment Frequency",
      "type": "text",
      "required": false
    },
    {
      "key": "tenant_contact",
      "label": "Tenant Contact",
      "type": "text",
      "required": false
    },
    {
      "key": "owner_payout_account",
      "label": "Owner Payout Account",
      "type": "text",
      "required": false
    },
    {
      "key": "owner",
      "label": "Owner",
      "type": "text",
      "required": true
    },
    {
      "key": "owning_business_unit",
      "label": "Owning Business Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "owner_team",
      "label": "Owner Team",
      "type": "text",
      "required": false
    },
    {
      "key": "created_on",
      "label": "Created On",
      "type": "text",
      "required": false
    },
    {
      "key": "created_by",
      "label": "Created By",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_on",
      "label": "Modified On",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_by",
      "label": "Modified By",
      "type": "text",
      "required": false
    },
    {
      "key": "currency",
      "label": "Currency",
      "type": "text",
      "required": false
    },
    {
      "key": "exchange_rate",
      "label": "Exchange Rate",
      "type": "text",
      "required": false
    },
    {
      "key": "status",
      "label": "Status",
      "type": "select",
      "required": false
    },
    {
      "key": "status_reason",
      "label": "Status Reason",
      "type": "select",
      "required": false
    },
    {
      "key": "import_sequence_number",
      "label": "Import Sequence Number",
      "type": "text",
      "required": false
    },
    {
      "key": "time_zone_rule_version_number",
      "label": "Time Zone Rule Version Number",
      "type": "text",
      "required": false
    },
    {
      "key": "utc_conversion_time_zone_code",
      "label": "UTC Conversion Time Zone Code",
      "type": "text",
      "required": false
    },
    {
      "key": "version_number",
      "label": "Version Number",
      "type": "text",
      "required": false
    }
  ],
  "statuses": {
    "Active": "Active",
    "Inactive": "Inactive"
  },
  "transitions": [],
  "views": {
    "list": {
      "columns": [
        {
          "key": "mou",
          "label": "MOU-2026-0018",
          "width": 1
        },
        {
          "key": "tenant",
          "label": "Tenant",
          "width": 1
        },
        {
          "key": "screening_status",
          "label": "Screening Status",
          "width": 1
        },
        {
          "key": "leasing_lead_owner",
          "label": "Leasing Lead Owner",
          "width": 1
        },
        {
          "key": "mall_name",
          "label": "Mall Name",
          "width": 1
        },
        {
          "key": "leasable_area",
          "label": "Leasable Area",
          "width": 1
        }
      ],
      "filters": [],
      "kpis": [],
      "kanbanBy": null
    },
    "detail": {
      "tabs": [
        {
          "key": "overview",
          "label": "Overview",
          "fields": [
            "mou",
            "tenant",
            "screening_status",
            "leasing_lead_owner",
            "mall_name",
            "leasable_area",
            "occupancy",
            "gop",
            "cash_flow",
            "rental_unit",
            "rent_price_m",
            "maintenance",
            "unit_status",
            "tenant_2",
            "reservation_contract_date",
            "trade_name",
            "permitted_use",
            "lease_term",
            "handover_date",
            "rent_commencement",
            "fit_out_period",
            "charges",
            "status_workflow",
            "basic_rent",
            "percentage_rent",
            "cafc",
            "utilities",
            "deposits",
            "guarantees",
            "penalties",
            "damages",
            "early_termination",
            "vat",
            "insurance",
            "licensing",
            "lease_start",
            "lease_end",
            "escalation_annual",
            "security_deposit",
            "renewal_option",
            "penalty",
            "rent_due_day",
            "payment_frequency",
            "tenant_contact",
            "owner_payout_account",
            "owner",
            "owning_business_unit",
            "owner_team",
            "created_on",
            "created_by",
            "modified_on",
            "modified_by",
            "currency",
            "exchange_rate",
            "status",
            "status_reason",
            "import_sequence_number",
            "time_zone_rule_version_number",
            "utc_conversion_time_zone_code",
            "version_number"
          ]
        }
      ]
    }
  },
  "rbac": {
    "Admin": {
      "create": true,
      "read": true,
      "update": true,
      "delete": true,
      "approve": true,
      "export": true,
      "fields": {
        "hidden": [],
        "readonly": []
      }
    }
  },
  "hooks": {},
  "requirements": [
    "REQ-24-586",
    "REQ-24-587",
    "REQ-24-588",
    "REQ-24-589",
    "REQ-24-590",
    "REQ-24-591",
    "REQ-24-592",
    "REQ-24-593",
    "REQ-24-594",
    "REQ-24-595",
    "REQ-24-596"
  ]
};

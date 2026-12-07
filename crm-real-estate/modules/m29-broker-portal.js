export default {
  "code": "M29",
  "screens": [
    "S29-List",
    "S29-Form",
    "S29-Detail"
  ],
  "entity": "broker_portal",
  "idPrefix": "BPT",
  "sheetTab": "_",
  "group": "portal",
  "fields": [
    {
      "key": "broker_account_a_to_z",
      "label": "Broker Account — A to Z",
      "type": "text",
      "required": false
    },
    {
      "key": "broker",
      "label": "Broker",
      "type": "text",
      "required": true
    },
    {
      "key": "self_registered",
      "label": "Self Registered",
      "type": "text",
      "required": false
    },
    {
      "key": "kyc_documents",
      "label": "KYC Documents",
      "type": "text",
      "required": false
    },
    {
      "key": "e_signature",
      "label": "E-Signature",
      "type": "text",
      "required": false
    },
    {
      "key": "account_status",
      "label": "Account Status",
      "type": "select",
      "required": false
    },
    {
      "key": "brm",
      "label": "BRM",
      "type": "text",
      "required": false
    },
    {
      "key": "category",
      "label": "Category",
      "type": "text",
      "required": false
    },
    {
      "key": "commission_linkage",
      "label": "Commission Linkage",
      "type": "text",
      "required": false
    },
    {
      "key": "activation_notification",
      "label": "Activation Notification",
      "type": "text",
      "required": false
    },
    {
      "key": "client",
      "label": "Client",
      "type": "text",
      "required": true
    },
    {
      "key": "cil_issued",
      "label": "CIL Issued",
      "type": "text",
      "required": false
    },
    {
      "key": "cil_validity",
      "label": "CIL Validity",
      "type": "text",
      "required": false
    },
    {
      "key": "phone_collision_check",
      "label": "Phone Collision Check",
      "type": "phone",
      "required": false
    },
    {
      "key": "competing_broker_protection",
      "label": "Competing Broker Protection",
      "type": "text",
      "required": false
    },
    {
      "key": "linked_eoi_request",
      "label": "Linked EOI Request",
      "type": "text",
      "required": false
    },
    {
      "key": "follow_reservation",
      "label": "Follow Reservation",
      "type": "text",
      "required": false
    },
    {
      "key": "cil_expiry_handling",
      "label": "CIL Expiry Handling",
      "type": "text",
      "required": false
    },
    {
      "key": "gross_commission",
      "label": "Gross Commission",
      "type": "text",
      "required": false
    },
    {
      "key": "tax",
      "label": "Tax",
      "type": "text",
      "required": false
    },
    {
      "key": "net_gross_tax",
      "label": "Net = Gross − Tax",
      "type": "text",
      "required": false
    },
    {
      "key": "entitlement",
      "label": "Entitlement",
      "type": "text",
      "required": false
    },
    {
      "key": "approval",
      "label": "Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "bank_transfer",
      "label": "Bank Transfer",
      "type": "text",
      "required": false
    },
    {
      "key": "objection_to_calculation",
      "label": "Objection to Calculation",
      "type": "text",
      "required": false
    },
    {
      "key": "contracted_inventory",
      "label": "Contracted Inventory",
      "type": "text",
      "required": false
    },
    {
      "key": "prices_visible",
      "label": "Prices Visible",
      "type": "number",
      "required": false
    },
    {
      "key": "availability_visible",
      "label": "Availability Visible",
      "type": "text",
      "required": false
    },
    {
      "key": "portal_username",
      "label": "Portal Username",
      "type": "text",
      "required": false
    },
    {
      "key": "last_login",
      "label": "Last Login",
      "type": "text",
      "required": false
    },
    {
      "key": "failed_login_attempts",
      "label": "Failed Login Attempts",
      "type": "text",
      "required": false
    },
    {
      "key": "portal_language",
      "label": "Portal Language",
      "type": "text",
      "required": false
    },
    {
      "key": "notification_preference",
      "label": "Notification Preference",
      "type": "text",
      "required": false
    },
    {
      "key": "document_expiry_alert",
      "label": "Document Expiry Alert",
      "type": "text",
      "required": false
    },
    {
      "key": "support_requests",
      "label": "Support Requests",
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
          "key": "broker_account_a_to_z",
          "label": "Broker Account — A to Z",
          "width": 1
        },
        {
          "key": "broker",
          "label": "Broker",
          "width": 1
        },
        {
          "key": "self_registered",
          "label": "Self Registered",
          "width": 1
        },
        {
          "key": "kyc_documents",
          "label": "KYC Documents",
          "width": 1
        },
        {
          "key": "e_signature",
          "label": "E-Signature",
          "width": 1
        },
        {
          "key": "account_status",
          "label": "Account Status",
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
            "broker_account_a_to_z",
            "broker",
            "self_registered",
            "kyc_documents",
            "e_signature",
            "account_status",
            "brm",
            "category",
            "commission_linkage",
            "activation_notification",
            "client",
            "cil_issued",
            "cil_validity",
            "phone_collision_check",
            "competing_broker_protection",
            "linked_eoi_request",
            "follow_reservation",
            "cil_expiry_handling",
            "gross_commission",
            "tax",
            "net_gross_tax",
            "entitlement",
            "approval",
            "bank_transfer",
            "objection_to_calculation",
            "contracted_inventory",
            "prices_visible",
            "availability_visible",
            "portal_username",
            "last_login",
            "failed_login_attempts",
            "portal_language",
            "notification_preference",
            "document_expiry_alert",
            "support_requests",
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
    "REQ-29-653",
    "REQ-29-654",
    "REQ-29-655",
    "REQ-29-656",
    "REQ-29-657",
    "REQ-29-658",
    "REQ-29-659",
    "REQ-29-660",
    "REQ-29-661",
    "REQ-29-662",
    "REQ-29-663",
    "REQ-29-664",
    "REQ-29-665",
    "REQ-29-666"
  ]
};

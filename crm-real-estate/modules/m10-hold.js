export default {
  "code": "M10",
  "screens": [
    "S10-List",
    "S10-Form",
    "S10-Detail"
  ],
  "entity": "holds",
  "idPrefix": "HLD",
  "sheetTab": "Hold_Requests",
  "group": "sales",
  "fields": [
    {
      "key": "hr",
      "label": "HR-00184",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_no",
      "label": "Hold No.",
      "type": "text",
      "required": false
    },
    {
      "key": "initiated_from",
      "label": "Initiated From",
      "type": "text",
      "required": false
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "text",
      "required": true
    },
    {
      "key": "lead",
      "label": "Lead",
      "type": "text",
      "required": false
    },
    {
      "key": "project_phase",
      "label": "Project / Phase",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_eoi_amount",
      "label": "Paid EOI Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "unit",
      "label": "Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "plan_type",
      "label": "Plan Type",
      "type": "text",
      "required": false
    },
    {
      "key": "plan",
      "label": "Plan",
      "type": "text",
      "required": false
    },
    {
      "key": "holding_receipt_mandatory",
      "label": "Holding Receipt (mandatory)",
      "type": "text",
      "required": true
    },
    {
      "key": "bank_details",
      "label": "Bank Details",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_price_before_discount",
      "label": "Unit Price Before Discount",
      "type": "number",
      "required": false
    },
    {
      "key": "unit_price_after_discount",
      "label": "Unit Price After Discount",
      "type": "number",
      "required": false
    },
    {
      "key": "discount",
      "label": "Discount %",
      "type": "number",
      "required": false
    },
    {
      "key": "holding_min",
      "label": "Holding Min",
      "type": "text",
      "required": false
    },
    {
      "key": "total_paid_eoi_hold",
      "label": "Total Paid (EOI + Hold)",
      "type": "number",
      "required": false
    },
    {
      "key": "hold_type",
      "label": "Hold Type",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_duration",
      "label": "Hold Duration",
      "type": "text",
      "required": false
    },
    {
      "key": "custom_expiry",
      "label": "Custom Expiry",
      "type": "text",
      "required": false
    },
    {
      "key": "expiration_date_calc",
      "label": "Expiration Date Calc",
      "type": "date",
      "required": false
    },
    {
      "key": "auto_unhold",
      "label": "Auto-Unhold",
      "type": "text",
      "required": false
    },
    {
      "key": "price_lock",
      "label": "Price Lock",
      "type": "number",
      "required": false
    },
    {
      "key": "operations_approval",
      "label": "Operations Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_approval",
      "label": "Sales Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "ar_finance_approval",
      "label": "AR / Finance Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "workflow_stage",
      "label": "Workflow Stage",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_reason",
      "label": "Hold Reason",
      "type": "text",
      "required": false
    },
    {
      "key": "holding_receipt_no",
      "label": "Holding Receipt No.",
      "type": "text",
      "required": false
    },
    {
      "key": "received_by",
      "label": "Received By",
      "type": "text",
      "required": false
    },
    {
      "key": "extension_count",
      "label": "Extension Count",
      "type": "text",
      "required": false
    },
    {
      "key": "max_extension_days",
      "label": "Max Extension Days",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_released_on",
      "label": "Hold Released On",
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
          "key": "hr",
          "label": "HR-00184",
          "width": 1
        },
        {
          "key": "hold_no",
          "label": "Hold No.",
          "width": 1
        },
        {
          "key": "initiated_from",
          "label": "Initiated From",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "lead",
          "label": "Lead",
          "width": 1
        },
        {
          "key": "project_phase",
          "label": "Project / Phase",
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
            "hr",
            "hold_no",
            "initiated_from",
            "customer",
            "lead",
            "project_phase",
            "paid_eoi_amount",
            "unit",
            "plan_type",
            "plan",
            "holding_receipt_mandatory",
            "bank_details",
            "unit_price_before_discount",
            "unit_price_after_discount",
            "discount",
            "holding_min",
            "total_paid_eoi_hold",
            "hold_type",
            "hold_duration",
            "custom_expiry",
            "expiration_date_calc",
            "auto_unhold",
            "price_lock",
            "operations_approval",
            "sales_approval",
            "ar_finance_approval",
            "workflow_stage",
            "hold_reason",
            "holding_receipt_no",
            "received_by",
            "extension_count",
            "max_extension_days",
            "hold_released_on",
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
    "REQ-10-270",
    "REQ-10-271",
    "REQ-10-272",
    "REQ-10-273",
    "REQ-10-274",
    "REQ-10-275",
    "REQ-10-276",
    "REQ-10-277",
    "REQ-10-278",
    "REQ-10-279",
    "REQ-10-280",
    "REQ-10-281",
    "REQ-10-282",
    "REQ-10-283",
    "REQ-10-284",
    "REQ-10-285"
  ]
};

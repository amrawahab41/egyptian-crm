export default {
  "code": "M14",
  "screens": [
    "S14-List",
    "S14-Form",
    "S14-Detail"
  ],
  "entity": "cancellations",
  "idPrefix": "CXL",
  "sheetTab": "Cancellations_Refunds",
  "group": "post-sales",
  "fields": [
    {
      "key": "can",
      "label": "CAN-00192",
      "type": "text",
      "required": false
    },
    {
      "key": "cancellation_no",
      "label": "Cancellation No.",
      "type": "text",
      "required": false
    },
    {
      "key": "request_type",
      "label": "Request Type",
      "type": "text",
      "required": false
    },
    {
      "key": "ticket",
      "label": "Ticket",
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
      "key": "unit",
      "label": "Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "cancellation_reason",
      "label": "Cancellation Reason",
      "type": "text",
      "required": true
    },
    {
      "key": "cancellation_form",
      "label": "Cancellation Form",
      "type": "text",
      "required": false
    },
    {
      "key": "fee_default",
      "label": "Fee Default %",
      "type": "number",
      "required": false
    },
    {
      "key": "fee_editable",
      "label": "Fee Editable %",
      "type": "number",
      "required": false
    },
    {
      "key": "fee_amount",
      "label": "Fee Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "total_paid",
      "label": "Total Paid",
      "type": "number",
      "required": false
    },
    {
      "key": "refund_amount_paid_fee",
      "label": "Refund Amount (Paid − Fee)",
      "type": "number",
      "required": false
    },
    {
      "key": "refund_status",
      "label": "Refund Status",
      "type": "select",
      "required": false
    },
    {
      "key": "down_payment_collected",
      "label": "Down Payment Collected",
      "type": "text",
      "required": false
    },
    {
      "key": "down_payment_bounced",
      "label": "Down Payment Bounced",
      "type": "text",
      "required": false
    },
    {
      "key": "penalty",
      "label": "Penalty %",
      "type": "number",
      "required": false
    },
    {
      "key": "penalty_amount",
      "label": "Penalty Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "crm_stage",
      "label": "CRM Stage",
      "type": "text",
      "required": false
    },
    {
      "key": "hos_approval",
      "label": "HOS Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "operations_approval",
      "label": "Operations Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "finance_approval",
      "label": "Finance Approval",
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
      "key": "unit_status_after_cancel",
      "label": "Unit Status After Cancel",
      "type": "select",
      "required": false
    },
    {
      "key": "repriced",
      "label": "Repriced",
      "type": "number",
      "required": false
    },
    {
      "key": "release_date",
      "label": "Release Date",
      "type": "date",
      "required": false
    },
    {
      "key": "request_channel",
      "label": "Request Channel",
      "type": "text",
      "required": false
    },
    {
      "key": "cancellation_date",
      "label": "Cancellation Date",
      "type": "date",
      "required": false
    },
    {
      "key": "documents_complete",
      "label": "Documents Complete",
      "type": "text",
      "required": false
    },
    {
      "key": "refund_method",
      "label": "Refund Method",
      "type": "text",
      "required": false
    },
    {
      "key": "refund_reference",
      "label": "Refund Reference",
      "type": "text",
      "required": false
    },
    {
      "key": "sla_days",
      "label": "SLA Days",
      "type": "text",
      "required": false
    },
    {
      "key": "refunded_on",
      "label": "Refunded On",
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
          "key": "can",
          "label": "CAN-00192",
          "width": 1
        },
        {
          "key": "cancellation_no",
          "label": "Cancellation No.",
          "width": 1
        },
        {
          "key": "request_type",
          "label": "Request Type",
          "width": 1
        },
        {
          "key": "ticket",
          "label": "Ticket",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "unit",
          "label": "Unit",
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
            "can",
            "cancellation_no",
            "request_type",
            "ticket",
            "customer",
            "unit",
            "cancellation_reason",
            "cancellation_form",
            "fee_default",
            "fee_editable",
            "fee_amount",
            "total_paid",
            "refund_amount_paid_fee",
            "refund_status",
            "down_payment_collected",
            "down_payment_bounced",
            "penalty",
            "penalty_amount",
            "crm_stage",
            "hos_approval",
            "operations_approval",
            "finance_approval",
            "workflow_stage",
            "unit_status_after_cancel",
            "repriced",
            "release_date",
            "request_channel",
            "cancellation_date",
            "documents_complete",
            "refund_method",
            "refund_reference",
            "sla_days",
            "refunded_on",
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
    "REQ-14-360",
    "REQ-14-361",
    "REQ-14-362",
    "REQ-14-363",
    "REQ-14-364",
    "REQ-14-365",
    "REQ-14-366",
    "REQ-14-367",
    "REQ-14-368",
    "REQ-14-369",
    "REQ-14-370",
    "REQ-14-371",
    "REQ-14-372",
    "REQ-14-373",
    "REQ-14-374",
    "REQ-14-375",
    "REQ-14-376",
    "REQ-14-377",
    "REQ-14-378",
    "REQ-14-379"
  ]
};

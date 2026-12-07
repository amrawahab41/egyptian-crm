export default {
  "code": "M17",
  "screens": [
    "S17-List",
    "S17-Form",
    "S17-Detail"
  ],
  "entity": "relocations",
  "idPrefix": "REL",
  "sheetTab": "Unit_Relocations",
  "group": "post-sales",
  "fields": [
    {
      "key": "rel",
      "label": "REL-00037",
      "type": "text",
      "required": false
    },
    {
      "key": "relocation_no",
      "label": "Relocation No.",
      "type": "text",
      "required": false
    },
    {
      "key": "open_ticket",
      "label": "Open Ticket",
      "type": "text",
      "required": true
    },
    {
      "key": "old_unit",
      "label": "Old Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "new_unit",
      "label": "New Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "old_area_type",
      "label": "Old Area / Type",
      "type": "number",
      "required": false
    },
    {
      "key": "new_area_type",
      "label": "New Area / Type",
      "type": "number",
      "required": false
    },
    {
      "key": "old_price",
      "label": "Old Price",
      "type": "number",
      "required": false
    },
    {
      "key": "new_price",
      "label": "New Price",
      "type": "number",
      "required": false
    },
    {
      "key": "configuration_pdf",
      "label": "Configuration PDF",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_head_approval",
      "label": "Sales Head Approval",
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
      "key": "ceo_approval",
      "label": "CEO Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "rejection_reason",
      "label": "Rejection Reason",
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
      "key": "old_ref",
      "label": "Old Ref #",
      "type": "text",
      "required": false
    },
    {
      "key": "reserved_new_unit_linked_to_old_ref",
      "label": "Reserved New Unit linked to Old Ref",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_amount_transferred",
      "label": "Paid Amount Transferred",
      "type": "number",
      "required": false
    },
    {
      "key": "revised_payment_schedule",
      "label": "Revised Payment Schedule",
      "type": "text",
      "required": false
    },
    {
      "key": "difference_to_pay",
      "label": "Difference to Pay",
      "type": "text",
      "required": false
    },
    {
      "key": "new_reservation_form",
      "label": "New Reservation Form",
      "type": "text",
      "required": false
    },
    {
      "key": "relocation_form",
      "label": "Relocation Form",
      "type": "text",
      "required": false
    },
    {
      "key": "payment_schedule",
      "label": "Payment Schedule",
      "type": "text",
      "required": false
    },
    {
      "key": "attachments",
      "label": "Attachments",
      "type": "text",
      "required": false
    },
    {
      "key": "requested_on",
      "label": "Requested On",
      "type": "text",
      "required": false
    },
    {
      "key": "preferred_project",
      "label": "Preferred Project",
      "type": "text",
      "required": false
    },
    {
      "key": "price_difference",
      "label": "Price Difference",
      "type": "number",
      "required": false
    },
    {
      "key": "relocation_fee",
      "label": "Relocation Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "effective_date",
      "label": "Effective Date",
      "type": "date",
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
          "key": "rel",
          "label": "REL-00037",
          "width": 1
        },
        {
          "key": "relocation_no",
          "label": "Relocation No.",
          "width": 1
        },
        {
          "key": "open_ticket",
          "label": "Open Ticket",
          "width": 1
        },
        {
          "key": "old_unit",
          "label": "Old Unit",
          "width": 1
        },
        {
          "key": "new_unit",
          "label": "New Unit",
          "width": 1
        },
        {
          "key": "old_area_type",
          "label": "Old Area / Type",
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
            "rel",
            "relocation_no",
            "open_ticket",
            "old_unit",
            "new_unit",
            "old_area_type",
            "new_area_type",
            "old_price",
            "new_price",
            "configuration_pdf",
            "sales_head_approval",
            "finance_approval",
            "ceo_approval",
            "rejection_reason",
            "workflow_stage",
            "old_ref",
            "reserved_new_unit_linked_to_old_ref",
            "paid_amount_transferred",
            "revised_payment_schedule",
            "difference_to_pay",
            "new_reservation_form",
            "relocation_form",
            "payment_schedule",
            "attachments",
            "requested_on",
            "preferred_project",
            "price_difference",
            "relocation_fee",
            "effective_date",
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
    "REQ-17-429",
    "REQ-17-430",
    "REQ-17-431",
    "REQ-17-432",
    "REQ-17-433",
    "REQ-17-434",
    "REQ-17-435",
    "REQ-17-436",
    "REQ-17-437",
    "REQ-17-438",
    "REQ-17-439",
    "REQ-17-440",
    "REQ-17-441",
    "REQ-17-442",
    "REQ-17-443",
    "REQ-17-444",
    "REQ-17-445",
    "REQ-17-446",
    "REQ-17-447",
    "REQ-17-448"
  ]
};

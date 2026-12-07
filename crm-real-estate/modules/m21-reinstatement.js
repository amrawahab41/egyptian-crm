export default {
  "code": "M21",
  "screens": [
    "S21-List",
    "S21-Form",
    "S21-Detail"
  ],
  "entity": "reinstatements",
  "idPrefix": "RIN",
  "sheetTab": "Reinstatements",
  "group": "post-sales",
  "fields": [
    {
      "key": "rei",
      "label": "REI-00014",
      "type": "text",
      "required": false
    },
    {
      "key": "reinstatement_no",
      "label": "Reinstatement No.",
      "type": "text",
      "required": false
    },
    {
      "key": "original_contract",
      "label": "Original Contract",
      "type": "text",
      "required": true
    },
    {
      "key": "unused_cancellation_fee",
      "label": "Unused Cancellation Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "fee_flag",
      "label": "Fee Flag",
      "type": "number",
      "required": false
    },
    {
      "key": "eligibility_period",
      "label": "Eligibility Period",
      "type": "text",
      "required": false
    },
    {
      "key": "minimum_value_reusable",
      "label": "Minimum Value Reusable",
      "type": "number",
      "required": false
    },
    {
      "key": "cancellation_value",
      "label": "Cancellation Value",
      "type": "number",
      "required": false
    },
    {
      "key": "reuse_selection",
      "label": "Reuse Selection",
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
      "key": "new_price",
      "label": "New Price",
      "type": "number",
      "required": false
    },
    {
      "key": "fees_applied",
      "label": "Fees Applied",
      "type": "number",
      "required": false
    },
    {
      "key": "down_payment",
      "label": "Down Payment",
      "type": "text",
      "required": false
    },
    {
      "key": "marked_as",
      "label": "Marked As",
      "type": "text",
      "required": false
    },
    {
      "key": "references_old_contracts",
      "label": "References Old Contracts",
      "type": "text",
      "required": false
    },
    {
      "key": "customer_service",
      "label": "Customer Service",
      "type": "text",
      "required": false
    },
    {
      "key": "finance",
      "label": "Finance",
      "type": "text",
      "required": false
    },
    {
      "key": "ceo",
      "label": "CEO",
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
      "key": "reinstatement_date",
      "label": "Reinstatement Date",
      "type": "date",
      "required": false
    },
    {
      "key": "original_contract_2",
      "label": "Original Contract",
      "type": "text",
      "required": false
    },
    {
      "key": "reused_fee_amount",
      "label": "Reused Fee Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "new_contract_value",
      "label": "New Contract Value",
      "type": "number",
      "required": false
    },
    {
      "key": "approved_by",
      "label": "Approved By",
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
          "key": "rei",
          "label": "REI-00014",
          "width": 1
        },
        {
          "key": "reinstatement_no",
          "label": "Reinstatement No.",
          "width": 1
        },
        {
          "key": "original_contract",
          "label": "Original Contract",
          "width": 1
        },
        {
          "key": "unused_cancellation_fee",
          "label": "Unused Cancellation Fee",
          "width": 1
        },
        {
          "key": "fee_flag",
          "label": "Fee Flag",
          "width": 1
        },
        {
          "key": "eligibility_period",
          "label": "Eligibility Period",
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
            "rei",
            "reinstatement_no",
            "original_contract",
            "unused_cancellation_fee",
            "fee_flag",
            "eligibility_period",
            "minimum_value_reusable",
            "cancellation_value",
            "reuse_selection",
            "new_unit",
            "new_price",
            "fees_applied",
            "down_payment",
            "marked_as",
            "references_old_contracts",
            "customer_service",
            "finance",
            "ceo",
            "workflow_stage",
            "reinstatement_date",
            "original_contract_2",
            "reused_fee_amount",
            "new_contract_value",
            "approved_by",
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
    "REQ-21-531",
    "REQ-21-532",
    "REQ-21-533",
    "REQ-21-534",
    "REQ-21-535",
    "REQ-21-536",
    "REQ-21-537",
    "REQ-21-538",
    "REQ-21-539",
    "REQ-21-540",
    "REQ-21-541",
    "REQ-21-542",
    "REQ-21-543",
    "REQ-21-544",
    "REQ-21-545",
    "REQ-21-546"
  ]
};

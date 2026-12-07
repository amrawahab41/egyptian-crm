export default {
  "code": "M16",
  "screens": [
    "S16-List",
    "S16-Form",
    "S16-Detail"
  ],
  "entity": "ownership_transfers",
  "idPrefix": "OWN",
  "sheetTab": "Ownership_Transfers",
  "group": "post-sales",
  "fields": [
    {
      "key": "own",
      "label": "OWN-00061",
      "type": "text",
      "required": false
    },
    {
      "key": "transfer_no",
      "label": "Transfer No.",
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
      "key": "old_customer",
      "label": "Old Customer",
      "type": "text",
      "required": true
    },
    {
      "key": "new_customer",
      "label": "New Customer",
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
      "key": "customer_action",
      "label": "Customer Action",
      "type": "text",
      "required": false
    },
    {
      "key": "transfer_fee",
      "label": "Transfer Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "transfer_fee_basis",
      "label": "Transfer Fee Basis",
      "type": "number",
      "required": false
    },
    {
      "key": "wallet_handling",
      "label": "Wallet Handling",
      "type": "text",
      "required": false
    },
    {
      "key": "cheque_replacement",
      "label": "Cheque Replacement",
      "type": "text",
      "required": false
    },
    {
      "key": "cheque_retention",
      "label": "Cheque Retention",
      "type": "text",
      "required": false
    },
    {
      "key": "new_cheque_total",
      "label": "New Cheque Total",
      "type": "number",
      "required": false
    },
    {
      "key": "maintenance_diff",
      "label": "Maintenance Diff",
      "type": "text",
      "required": false
    },
    {
      "key": "delivery_date_update",
      "label": "Delivery Date Update",
      "type": "date",
      "required": false
    },
    {
      "key": "ownership_docs_printed",
      "label": "Ownership Docs Printed",
      "type": "text",
      "required": false
    },
    {
      "key": "annexes_printed",
      "label": "Annexes Printed",
      "type": "text",
      "required": false
    },
    {
      "key": "transfer_date",
      "label": "Transfer Date",
      "type": "date",
      "required": false
    },
    {
      "key": "transfer_fee_2",
      "label": "Transfer Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "buyer_national_id",
      "label": "Buyer National ID",
      "type": "text",
      "required": false
    },
    {
      "key": "assignment_deed",
      "label": "Assignment / Deed",
      "type": "text",
      "required": false
    },
    {
      "key": "notary",
      "label": "Notary",
      "type": "text",
      "required": false
    },
    {
      "key": "existing_owner_approval",
      "label": "Existing Owner Approval",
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
          "key": "own",
          "label": "OWN-00061",
          "width": 1
        },
        {
          "key": "transfer_no",
          "label": "Transfer No.",
          "width": 1
        },
        {
          "key": "initiated_from",
          "label": "Initiated From",
          "width": 1
        },
        {
          "key": "old_customer",
          "label": "Old Customer",
          "width": 1
        },
        {
          "key": "new_customer",
          "label": "New Customer",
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
            "own",
            "transfer_no",
            "initiated_from",
            "old_customer",
            "new_customer",
            "unit",
            "customer_action",
            "transfer_fee",
            "transfer_fee_basis",
            "wallet_handling",
            "cheque_replacement",
            "cheque_retention",
            "new_cheque_total",
            "maintenance_diff",
            "delivery_date_update",
            "ownership_docs_printed",
            "annexes_printed",
            "transfer_date",
            "transfer_fee_2",
            "buyer_national_id",
            "assignment_deed",
            "notary",
            "existing_owner_approval",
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
    "REQ-16-410",
    "REQ-16-411",
    "REQ-16-412",
    "REQ-16-413",
    "REQ-16-414",
    "REQ-16-415",
    "REQ-16-416",
    "REQ-16-417",
    "REQ-16-418",
    "REQ-16-419",
    "REQ-16-420",
    "REQ-16-421",
    "REQ-16-422",
    "REQ-16-423",
    "REQ-16-424",
    "REQ-16-425",
    "REQ-16-426",
    "REQ-16-427",
    "REQ-16-428"
  ]
};

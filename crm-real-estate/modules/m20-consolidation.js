export default {
  "code": "M20",
  "screens": [
    "S20-List",
    "S20-Form",
    "S20-Detail"
  ],
  "entity": "consolidations",
  "idPrefix": "CON",
  "sheetTab": "Unit_Consolidations",
  "group": "post-sales",
  "fields": [
    {
      "key": "con",
      "label": "CON-00011",
      "type": "text",
      "required": false
    },
    {
      "key": "consolidation_no",
      "label": "Consolidation No.",
      "type": "text",
      "required": false
    },
    {
      "key": "same_owner_first_degree_relative",
      "label": "Same Owner / First-degree Relative",
      "type": "text",
      "required": false
    },
    {
      "key": "source_unit",
      "label": "Source Unit 1",
      "type": "text",
      "required": false
    },
    {
      "key": "source_unit_2",
      "label": "Source Unit 2",
      "type": "text",
      "required": false
    },
    {
      "key": "target_unit",
      "label": "Target Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "merging_limit_max",
      "label": "Merging Limit (max 2 → 1)",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_on_unit",
      "label": "Paid on Unit 1",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_on_unit_2",
      "label": "Paid on Unit 2",
      "type": "text",
      "required": false
    },
    {
      "key": "total_paid",
      "label": "Total Paid",
      "type": "number",
      "required": false
    },
    {
      "key": "dues_on_target",
      "label": "Dues on Target",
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
      "key": "target_unit_free_of_penalties",
      "label": "Target Unit Free of Penalties",
      "type": "text",
      "required": false
    },
    {
      "key": "consolidation_fee_rule",
      "label": "Consolidation Fee Rule",
      "type": "number",
      "required": false
    },
    {
      "key": "consolidation_fee",
      "label": "Consolidation Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "bulk_deals_discount_recalculated",
      "label": "Bulk Deals Discount Recalculated",
      "type": "text",
      "required": false
    },
    {
      "key": "no_early_payment_discounts",
      "label": "No Early Payment Discounts",
      "type": "text",
      "required": false
    },
    {
      "key": "cancellation_after_merging",
      "label": "Cancellation After Merging",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_status",
      "label": "Unit 1 Status",
      "type": "select",
      "required": false
    },
    {
      "key": "unit_status_2",
      "label": "Unit 2 Status",
      "type": "select",
      "required": false
    },
    {
      "key": "target_unit_status",
      "label": "Target Unit Status",
      "type": "select",
      "required": false
    },
    {
      "key": "consolidation_date",
      "label": "Consolidation Date",
      "type": "date",
      "required": false
    },
    {
      "key": "retained_contract",
      "label": "Retained Contract",
      "type": "text",
      "required": false
    },
    {
      "key": "cancelled_contract",
      "label": "Cancelled Contract",
      "type": "text",
      "required": false
    },
    {
      "key": "new_unit",
      "label": "New Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "difference_amount",
      "label": "Difference Amount",
      "type": "number",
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
          "key": "con",
          "label": "CON-00011",
          "width": 1
        },
        {
          "key": "consolidation_no",
          "label": "Consolidation No.",
          "width": 1
        },
        {
          "key": "same_owner_first_degree_relative",
          "label": "Same Owner / First-degree Relative",
          "width": 1
        },
        {
          "key": "source_unit",
          "label": "Source Unit 1",
          "width": 1
        },
        {
          "key": "source_unit_2",
          "label": "Source Unit 2",
          "width": 1
        },
        {
          "key": "target_unit",
          "label": "Target Unit",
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
            "con",
            "consolidation_no",
            "same_owner_first_degree_relative",
            "source_unit",
            "source_unit_2",
            "target_unit",
            "merging_limit_max",
            "paid_on_unit",
            "paid_on_unit_2",
            "total_paid",
            "dues_on_target",
            "difference_to_pay",
            "target_unit_free_of_penalties",
            "consolidation_fee_rule",
            "consolidation_fee",
            "bulk_deals_discount_recalculated",
            "no_early_payment_discounts",
            "cancellation_after_merging",
            "unit_status",
            "unit_status_2",
            "target_unit_status",
            "consolidation_date",
            "retained_contract",
            "cancelled_contract",
            "new_unit",
            "difference_amount",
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
    "REQ-20-520",
    "REQ-20-521",
    "REQ-20-522",
    "REQ-20-523",
    "REQ-20-524",
    "REQ-20-525",
    "REQ-20-526",
    "REQ-20-527",
    "REQ-20-528",
    "REQ-20-529",
    "REQ-20-530"
  ]
};

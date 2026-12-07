export default {
  "code": "M04",
  "screens": [
    "S04-List",
    "S04-Form",
    "S04-Detail"
  ],
  "entity": "payment_plans",
  "idPrefix": "PP",
  "sheetTab": "Payment_Plans",
  "group": "finance",
  "fields": [
    {
      "key": "name",
      "label": "Name",
      "type": "text",
      "required": true
    },
    {
      "key": "years",
      "label": "Years",
      "type": "text",
      "required": true
    },
    {
      "key": "months",
      "label": "Months (0-11)",
      "type": "text",
      "required": false
    },
    {
      "key": "payment_interval",
      "label": "Payment Interval",
      "type": "text",
      "required": true
    },
    {
      "key": "maintenance",
      "label": "Maintenance %",
      "type": "number",
      "required": false
    },
    {
      "key": "percentage",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "months_after_previous_first_dp_is_at_contract_signing",
      "label": "Months After Previous (First DP is at contract signing)",
      "type": "text",
      "required": false
    },
    {
      "key": "percentage_2",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "percentage_3",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "repeat_count",
      "label": "Repeat Count",
      "type": "text",
      "required": false
    },
    {
      "key": "custom_offset",
      "label": "Custom Offset",
      "type": "text",
      "required": false
    },
    {
      "key": "specific_date_month_offset",
      "label": "Specific Date  /  Month Offset",
      "type": "date",
      "required": false
    },
    {
      "key": "percentage_4",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "date",
      "label": "Date",
      "type": "date",
      "required": false
    },
    {
      "key": "start_interval",
      "label": "Start Interval",
      "type": "text",
      "required": false
    },
    {
      "key": "end_interval",
      "label": "End Interval",
      "type": "text",
      "required": false
    },
    {
      "key": "auto_calculate",
      "label": "Auto Calculate",
      "type": "text",
      "required": false
    },
    {
      "key": "total_used_remaining",
      "label": "Total / Used / Remaining",
      "type": "number",
      "required": false
    },
    {
      "key": "interval_number",
      "label": "Interval Number",
      "type": "text",
      "required": false
    },
    {
      "key": "percentage_5",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "custom_months_offset",
      "label": "Custom Months Offset",
      "type": "text",
      "required": false
    },
    {
      "key": "payment_plan_preview",
      "label": "PAYMENT PLAN PREVIEW",
      "type": "text",
      "required": false
    },
    {
      "key": "field",
      "label": "#",
      "type": "text",
      "required": false
    },
    {
      "key": "field_2",
      "label": "1",
      "type": "text",
      "required": false
    },
    {
      "key": "field_3",
      "label": "2",
      "type": "text",
      "required": false
    },
    {
      "key": "field_4",
      "label": "3",
      "type": "text",
      "required": false
    },
    {
      "key": "field_5",
      "label": "4",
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
          "key": "name",
          "label": "Name",
          "width": 1
        },
        {
          "key": "years",
          "label": "Years",
          "width": 1
        },
        {
          "key": "months",
          "label": "Months (0-11)",
          "width": 1
        },
        {
          "key": "payment_interval",
          "label": "Payment Interval",
          "width": 1
        },
        {
          "key": "maintenance",
          "label": "Maintenance %",
          "width": 1
        },
        {
          "key": "percentage",
          "label": "Percentage",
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
            "name",
            "years",
            "months",
            "payment_interval",
            "maintenance",
            "percentage",
            "months_after_previous_first_dp_is_at_contract_signing",
            "percentage_2",
            "percentage_3",
            "repeat_count",
            "custom_offset",
            "specific_date_month_offset",
            "percentage_4",
            "date",
            "start_interval",
            "end_interval",
            "auto_calculate",
            "total_used_remaining",
            "interval_number",
            "percentage_5",
            "custom_months_offset",
            "payment_plan_preview",
            "field",
            "field_2",
            "field_3",
            "field_4",
            "field_5"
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
    "REQ-4-101",
    "REQ-4-102",
    "REQ-4-103",
    "REQ-4-104",
    "REQ-4-105",
    "REQ-4-106",
    "REQ-4-107",
    "REQ-4-108",
    "REQ-4-109",
    "REQ-4-110",
    "REQ-4-111",
    "REQ-4-112",
    "REQ-4-113",
    "REQ-4-114",
    "REQ-4-115",
    "REQ-4-116",
    "REQ-4-117",
    "REQ-4-118",
    "REQ-4-119",
    "REQ-4-120"
  ]
};

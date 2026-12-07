export default {
  "code": "M11",
  "screens": [
    "S11-List",
    "S11-Form",
    "S11-Detail"
  ],
  "entity": "bookings",
  "idPrefix": "BKG",
  "sheetTab": "Bookings",
  "group": "sales",
  "fields": [
    {
      "key": "book",
      "label": "Book-53",
      "type": "text",
      "required": false
    },
    {
      "key": "booking_code",
      "label": "Booking Code",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_person",
      "label": "Sales Person",
      "type": "text",
      "required": true
    },
    {
      "key": "booking_date",
      "label": "Booking Date",
      "type": "date",
      "required": true
    },
    {
      "key": "manager",
      "label": "Manager",
      "type": "text",
      "required": false
    },
    {
      "key": "director",
      "label": "Director",
      "type": "text",
      "required": false
    },
    {
      "key": "hold_request",
      "label": "Hold Request",
      "type": "text",
      "required": false
    },
    {
      "key": "eoi",
      "label": "EOI",
      "type": "text",
      "required": false
    },
    {
      "key": "unit",
      "label": "Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "project",
      "label": "Project",
      "type": "text",
      "required": true
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "text",
      "required": false
    },
    {
      "key": "lead_name",
      "label": "Lead Name",
      "type": "text",
      "required": true
    },
    {
      "key": "broker",
      "label": "Broker",
      "type": "text",
      "required": false
    },
    {
      "key": "broker_agent",
      "label": "Broker agent",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_office",
      "label": "Sales Office",
      "type": "text",
      "required": false
    },
    {
      "key": "status_reason",
      "label": "Status Reason",
      "type": "select",
      "required": false
    },
    {
      "key": "receipt_total_value",
      "label": "Receipt Total Value",
      "type": "number",
      "required": false
    },
    {
      "key": "expiration_date_calc",
      "label": "Expiration Date Calc",
      "type": "date",
      "required": false
    },
    {
      "key": "sent_to_approval",
      "label": "Sent to Approval?",
      "type": "text",
      "required": false
    },
    {
      "key": "manager_approved_on",
      "label": "Manager Approved On",
      "type": "text",
      "required": false
    },
    {
      "key": "director_approved_on",
      "label": "Director Approved On",
      "type": "text",
      "required": false
    },
    {
      "key": "sent_to_finance",
      "label": "Sent to Finance",
      "type": "text",
      "required": false
    },
    {
      "key": "finance_approved_on",
      "label": "Finance Approved On",
      "type": "text",
      "required": false
    },
    {
      "key": "cancel",
      "label": "Cancel",
      "type": "text",
      "required": false
    },
    {
      "key": "cancel_approved",
      "label": "Cancel Approved",
      "type": "text",
      "required": false
    },
    {
      "key": "pay",
      "label": "PAY-00871",
      "type": "text",
      "required": false
    },
    {
      "key": "mahmoud_ahmed_abdelsalam",
      "label": "Mahmoud ahmed abdelsalam",
      "type": "text",
      "required": false
    },
    {
      "key": "rcpt",
      "label": "RCPT-002214",
      "type": "text",
      "required": false
    },
    {
      "key": "ahmed_mohsen",
      "label": "Ahmed Mohsen",
      "type": "text",
      "required": false
    },
    {
      "key": "nouran_ashraf",
      "label": "Nouran Ashraf",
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
          "key": "book",
          "label": "Book-53",
          "width": 1
        },
        {
          "key": "booking_code",
          "label": "Booking Code",
          "width": 1
        },
        {
          "key": "sales_person",
          "label": "Sales Person",
          "width": 1
        },
        {
          "key": "booking_date",
          "label": "Booking Date",
          "width": 1
        },
        {
          "key": "manager",
          "label": "Manager",
          "width": 1
        },
        {
          "key": "director",
          "label": "Director",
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
            "book",
            "booking_code",
            "sales_person",
            "booking_date",
            "manager",
            "director",
            "hold_request",
            "eoi",
            "unit",
            "project",
            "customer",
            "lead_name",
            "broker",
            "broker_agent",
            "sales_office",
            "status_reason",
            "receipt_total_value",
            "expiration_date_calc",
            "sent_to_approval",
            "manager_approved_on",
            "director_approved_on",
            "sent_to_finance",
            "finance_approved_on",
            "cancel",
            "cancel_approved",
            "pay",
            "mahmoud_ahmed_abdelsalam",
            "rcpt",
            "ahmed_mohsen",
            "nouran_ashraf"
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
    "REQ-11-286",
    "REQ-11-287",
    "REQ-11-288",
    "REQ-11-289",
    "REQ-11-290",
    "REQ-11-291",
    "REQ-11-292",
    "REQ-11-293",
    "REQ-11-294",
    "REQ-11-295",
    "REQ-11-296",
    "REQ-11-297",
    "REQ-11-298",
    "REQ-11-299",
    "REQ-11-300",
    "REQ-11-301",
    "REQ-11-302",
    "REQ-11-303",
    "REQ-11-304",
    "REQ-11-305"
  ]
};

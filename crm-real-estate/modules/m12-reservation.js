export default {
  "code": "M12",
  "screens": [
    "S12-List",
    "S12-Form",
    "S12-Detail"
  ],
  "entity": "reservations",
  "idPrefix": "RES",
  "sheetTab": "Reservations",
  "group": "sales",
  "fields": [
    {
      "key": "res",
      "label": "RES-11,298",
      "type": "text",
      "required": false
    },
    {
      "key": "reservation_date",
      "label": "Reservation Date",
      "type": "date",
      "required": true
    },
    {
      "key": "project",
      "label": "Project",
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
      "key": "unit_type_sold",
      "label": "Unit Type (Sold)",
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
      "key": "down_payment_amt",
      "label": "Down payment Amt",
      "type": "text",
      "required": true
    },
    {
      "key": "installment_amount",
      "label": "Installment Amount",
      "type": "number",
      "required": true
    },
    {
      "key": "sales_person",
      "label": "Sales Person",
      "type": "text",
      "required": true
    },
    {
      "key": "reservation_type",
      "label": "Reservation Type",
      "type": "text",
      "required": true
    },
    {
      "key": "status_revert_to",
      "label": "Status Revert To",
      "type": "select",
      "required": true
    },
    {
      "key": "customer",
      "label": "Customer",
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
      "key": "remaining_down_pay",
      "label": "Remaining Down Pay",
      "type": "text",
      "required": false
    },
    {
      "key": "reservation_director",
      "label": "Reservation Director",
      "type": "text",
      "required": false
    },
    {
      "key": "booking_amount",
      "label": "Booking Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "validate",
      "label": "Validate",
      "type": "date",
      "required": true
    },
    {
      "key": "old_reservation",
      "label": "Old Reservation",
      "type": "text",
      "required": false
    },
    {
      "key": "source",
      "label": "Source",
      "type": "text",
      "required": true
    },
    {
      "key": "source_type",
      "label": "Source Type",
      "type": "text",
      "required": false
    },
    {
      "key": "walkin_location",
      "label": "Walkin Location",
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
      "key": "cancel_reason",
      "label": "Cancel Reason",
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
      "key": "payment_total",
      "label": "Payment Total",
      "type": "number",
      "required": false
    },
    {
      "key": "actual_receipt",
      "label": "Actual Receipt",
      "type": "text",
      "required": false
    },
    {
      "key": "replacement_total",
      "label": "Replacement Total",
      "type": "number",
      "required": false
    },
    {
      "key": "collected_amount",
      "label": "Collected Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "overseas",
      "label": "Overseas",
      "type": "text",
      "required": true
    },
    {
      "key": "legal_action",
      "label": "Legal Action",
      "type": "text",
      "required": false
    },
    {
      "key": "ready_to_sign_on",
      "label": "Ready To Sign On",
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
      "key": "res_dp",
      "label": "RES-11,298 — DP",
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
          "key": "res",
          "label": "RES-11,298",
          "width": 1
        },
        {
          "key": "reservation_date",
          "label": "Reservation Date",
          "width": 1
        },
        {
          "key": "project",
          "label": "Project",
          "width": 1
        },
        {
          "key": "unit",
          "label": "Unit",
          "width": 1
        },
        {
          "key": "unit_type_sold",
          "label": "Unit Type (Sold)",
          "width": 1
        },
        {
          "key": "eoi",
          "label": "EOI",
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
            "res",
            "reservation_date",
            "project",
            "unit",
            "unit_type_sold",
            "eoi",
            "down_payment_amt",
            "installment_amount",
            "sales_person",
            "reservation_type",
            "status_revert_to",
            "customer",
            "broker",
            "broker_agent",
            "remaining_down_pay",
            "reservation_director",
            "booking_amount",
            "validate",
            "old_reservation",
            "source",
            "source_type",
            "walkin_location",
            "cancel",
            "cancel_reason",
            "cancellation_date",
            "payment_total",
            "actual_receipt",
            "replacement_total",
            "collected_amount",
            "overseas",
            "legal_action",
            "ready_to_sign_on",
            "mahmoud_ahmed_abdelsalam",
            "res_dp",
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
    "REQ-12-314",
    "REQ-12-315",
    "REQ-12-316",
    "REQ-12-317",
    "REQ-12-318",
    "REQ-12-319",
    "REQ-12-320",
    "REQ-12-321",
    "REQ-12-322",
    "REQ-12-323",
    "REQ-12-324",
    "REQ-12-325",
    "REQ-12-326",
    "REQ-12-327",
    "REQ-12-328",
    "REQ-12-329",
    "REQ-12-330",
    "REQ-12-331",
    "REQ-12-332",
    "REQ-12-333"
  ]
};

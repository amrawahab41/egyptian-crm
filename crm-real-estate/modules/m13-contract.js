export default {
  "code": "M13",
  "screens": [
    "S13-List",
    "S13-Form",
    "S13-Detail"
  ],
  "entity": "contracts",
  "idPrefix": "CNT",
  "sheetTab": "Contracts",
  "group": "sales",
  "fields": [
    {
      "key": "con",
      "label": "Con - 7,149",
      "type": "text",
      "required": false
    },
    {
      "key": "name",
      "label": "Name",
      "type": "text",
      "required": false
    },
    {
      "key": "contract_date",
      "label": "Contract Date",
      "type": "date",
      "required": true
    },
    {
      "key": "combined_stakeholder",
      "label": "Combined Stakeholder",
      "type": "text",
      "required": false
    },
    {
      "key": "approve",
      "label": "Approve",
      "type": "text",
      "required": true
    },
    {
      "key": "contract_director",
      "label": "Contract Director",
      "type": "text",
      "required": false
    },
    {
      "key": "contract_delivery_date",
      "label": "Contract Delivery Date",
      "type": "date",
      "required": false
    },
    {
      "key": "delivery_date",
      "label": "Delivery Date",
      "type": "date",
      "required": false
    },
    {
      "key": "grace_duration",
      "label": "Grace Duration",
      "type": "text",
      "required": false
    },
    {
      "key": "contract_garden_area",
      "label": "Contract Garden Area",
      "type": "number",
      "required": false
    },
    {
      "key": "legal_case",
      "label": "Legal Case",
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
      "key": "sent_to_owner",
      "label": "Sent to Owner",
      "type": "text",
      "required": false
    },
    {
      "key": "sent_to_partner",
      "label": "Sent to Partner",
      "type": "text",
      "required": false
    },
    {
      "key": "sent_overseas",
      "label": "Sent Overseas",
      "type": "text",
      "required": false
    },
    {
      "key": "contract_sign_status",
      "label": "Contract Sign Status",
      "type": "select",
      "required": false
    },
    {
      "key": "sent_to_dc",
      "label": "Sent to DC",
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
      "key": "broker_claim_on",
      "label": "Broker Claim on",
      "type": "text",
      "required": false
    },
    {
      "key": "incentive_claim_on",
      "label": "Incentive Claim on",
      "type": "text",
      "required": false
    },
    {
      "key": "remaining_commission",
      "label": "Remaining commission",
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
    },
    {
      "key": "rcpt",
      "label": "RCPT-002214",
      "type": "text",
      "required": false
    },
    {
      "key": "nada_samir",
      "label": "Nada Samir",
      "type": "text",
      "required": false
    },
    {
      "key": "sherif_rasmy",
      "label": "Sherif Rasmy",
      "type": "text",
      "required": false
    },
    {
      "key": "contract_pdf",
      "label": "Contract PDF",
      "type": "text",
      "required": false
    },
    {
      "key": "broker_claim",
      "label": "Broker Claim",
      "type": "text",
      "required": false
    },
    {
      "key": "commission_calc",
      "label": "Commission Calc",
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
          "label": "Con - 7,149",
          "width": 1
        },
        {
          "key": "name",
          "label": "Name",
          "width": 1
        },
        {
          "key": "contract_date",
          "label": "Contract Date",
          "width": 1
        },
        {
          "key": "combined_stakeholder",
          "label": "Combined Stakeholder",
          "width": 1
        },
        {
          "key": "approve",
          "label": "Approve",
          "width": 1
        },
        {
          "key": "contract_director",
          "label": "Contract Director",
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
            "name",
            "contract_date",
            "combined_stakeholder",
            "approve",
            "contract_director",
            "contract_delivery_date",
            "delivery_date",
            "grace_duration",
            "contract_garden_area",
            "legal_case",
            "sent_to_finance",
            "sent_to_owner",
            "sent_to_partner",
            "sent_overseas",
            "contract_sign_status",
            "sent_to_dc",
            "hold_reason",
            "broker_claim_on",
            "incentive_claim_on",
            "remaining_commission",
            "mahmoud_ahmed_abdelsalam",
            "ahmed_mohsen",
            "nouran_ashraf",
            "rcpt",
            "nada_samir",
            "sherif_rasmy",
            "contract_pdf",
            "broker_claim",
            "commission_calc"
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
    "REQ-13-335",
    "REQ-13-336",
    "REQ-13-337",
    "REQ-13-338",
    "REQ-13-339",
    "REQ-13-340",
    "REQ-13-341",
    "REQ-13-342",
    "REQ-13-343",
    "REQ-13-344",
    "REQ-13-345",
    "REQ-13-346",
    "REQ-13-347",
    "REQ-13-348",
    "REQ-13-349",
    "REQ-13-350",
    "REQ-13-351",
    "REQ-13-352",
    "REQ-13-353",
    "REQ-13-354"
  ]
};

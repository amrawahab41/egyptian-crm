export default {
  "code": "M22",
  "screens": [
    "S22-List",
    "S22-Form",
    "S22-Detail"
  ],
  "entity": "brokers",
  "idPrefix": "BRK",
  "sheetTab": "Brokers",
  "group": "brokers",
  "fields": [
    {
      "key": "a_to_z",
      "label": "A to Z",
      "type": "text",
      "required": false
    },
    {
      "key": "name",
      "label": "Name",
      "type": "text",
      "required": true
    },
    {
      "key": "code",
      "label": "Code",
      "type": "text",
      "required": false
    },
    {
      "key": "email",
      "label": "Email",
      "type": "email",
      "required": false
    },
    {
      "key": "commercial_register",
      "label": "Commercial Register",
      "type": "text",
      "required": true
    },
    {
      "key": "commercial_register_governorate",
      "label": "Commercial Register Governorate",
      "type": "text",
      "required": false
    },
    {
      "key": "broker_signer",
      "label": "Broker Signer",
      "type": "text",
      "required": false
    },
    {
      "key": "contact_person",
      "label": "Contact Person",
      "type": "text",
      "required": true
    },
    {
      "key": "tax_contact_name",
      "label": "Tax/Contact Name",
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
      "key": "sr_manager",
      "label": "Sr. Manager",
      "type": "text",
      "required": false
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
      "key": "parent_broker",
      "label": "Parent Broker",
      "type": "text",
      "required": false
    },
    {
      "key": "accept_cil",
      "label": "Accept CIL",
      "type": "text",
      "required": true
    },
    {
      "key": "a_to_z_cil",
      "label": "A to Z — CIL",
      "type": "text",
      "required": false
    },
    {
      "key": "a_to_z_call_center",
      "label": "A to Z — Call Center",
      "type": "text",
      "required": false
    },
    {
      "key": "a_to_z_walkin",
      "label": "A to Z — Walkin",
      "type": "text",
      "required": false
    },
    {
      "key": "bc",
      "label": "BC-162",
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
          "key": "a_to_z",
          "label": "A to Z",
          "width": 1
        },
        {
          "key": "name",
          "label": "Name",
          "width": 1
        },
        {
          "key": "code",
          "label": "Code",
          "width": 1
        },
        {
          "key": "email",
          "label": "Email",
          "width": 1
        },
        {
          "key": "commercial_register",
          "label": "Commercial Register",
          "width": 1
        },
        {
          "key": "commercial_register_governorate",
          "label": "Commercial Register Governorate",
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
            "a_to_z",
            "name",
            "code",
            "email",
            "commercial_register",
            "commercial_register_governorate",
            "broker_signer",
            "contact_person",
            "tax_contact_name",
            "owner",
            "sr_manager",
            "manager",
            "director",
            "parent_broker",
            "accept_cil",
            "a_to_z_cil",
            "a_to_z_call_center",
            "a_to_z_walkin",
            "bc"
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
    "REQ-22-547",
    "REQ-22-548",
    "REQ-22-549",
    "REQ-22-550",
    "REQ-22-551",
    "REQ-22-552",
    "REQ-22-553",
    "REQ-22-554",
    "REQ-22-555",
    "REQ-22-556",
    "REQ-22-557",
    "REQ-22-558",
    "REQ-22-559",
    "REQ-22-560",
    "REQ-22-561",
    "REQ-22-562"
  ]
};

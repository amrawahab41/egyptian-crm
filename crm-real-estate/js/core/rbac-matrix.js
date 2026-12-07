// js/core/rbac-matrix.js — full RBAC matrix (Simulation of Governance)
import { setMatrix } from './rbac.js';

const MODULES = ['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14','M15','M16','M17','M18','M19','M20','M21','M22','M23','M24','M25','M26','M27','M28','M29'];

function allCrud() { return { create:true, read:true, update:true, delete:true, approve:true, export:true, fields:{ hidden:[], readonly:[] } }; }
function ro() { return { create:false, read:true, update:false, delete:false, approve:false, export:true, fields:{ hidden:[], readonly:[] } }; }
function none() { return { create:false, read:false, update:false, delete:false, approve:false, export:false, fields:{ hidden:['*'], readonly:[] } }; }

const matrix = {};
const roles = ['Admin','Sales Director','Sales Manager','Sales Rep','Sales Ops','Call Center','Finance/AR','Treasury','Legal','Business Analysis','Customer Service','Broker','Customer','Auditor'];
roles.forEach(r => { matrix[r] = {}; });

// Admin: everything
MODULES.forEach(m => { matrix['Admin'][m] = allCrud(); });

// Sales Director: all sales modules read/write/approve
['M01','M02','M07','M08','M09','M10','M11','M12','M13','M14','M15','M16','M17','M18','M19','M20','M21','M23','M25'].forEach(m => {
  matrix['Sales Director'][m] = allCrud();
  matrix['Sales Manager'][m] = { create:true, read:true, update:true, delete:false, approve:true, export:true, fields:{ hidden:[], readonly:[] } };
  matrix['Sales Rep'][m] = { create:true, read:true, update:true, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
  matrix['Sales Ops'][m] = { create:true, read:true, update:true, delete:false, approve:false, export:true, fields:{ hidden:[], readonly:[] } };
});
// Call Center: leads read/create, tickets
matrix['Call Center']['M07'] = { create:true, read:true, update:true, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
matrix['Call Center']['M25'] = { create:true, read:true, update:true, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
// Finance/AR
['M03','M04','M13','M14','M23'].forEach(m => { matrix['Finance/AR'][m] = allCrud(); });
// Treasury
['M03','M04','M23','M24'].forEach(m => { matrix['Treasury'][m] = allCrud(); });
// Legal
['M15','M16'].forEach(m => { matrix['Legal'][m] = allCrud(); });
// Business Analysis
['M02','M05'].forEach(m => { matrix['Business Analysis'][m] = { create:true, read:true, update:true, delete:false, approve:false, export:true, fields:{ hidden:[], readonly:[] } }; });
// Customer Service
['M08','M25'].forEach(m => { matrix['Customer Service'][m] = { create:true, read:true, update:true, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } }; });
// Broker
matrix['Broker']['M22'] = { create:false, read:true, update:false, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
matrix['Broker']['M29'] = { create:true, read:true, update:true, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
// Customer
matrix['Customer']['M27'] = { create:false, read:true, update:false, delete:false, approve:false, export:false, fields:{ hidden:[], readonly:[] } };
// Auditor: read-only all
MODULES.forEach(m => { matrix['Auditor'][m] = ro(); });

// fill missing with none()
roles.forEach(r => {
  MODULES.forEach(m => {
    if (!matrix[r][m]) matrix[r][m] = (r==='Admin') ? allCrud() : none();
  });
});

setMatrix(matrix);
export default matrix;

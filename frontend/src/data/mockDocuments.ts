import type { Doc, Activity } from '../types'
const d = (daysAgo: number, h = 9) => new Date(Date.now() - daysAgo * 864e5 - (24 - h) * 36e5).toISOString()
export const mockDocuments: Doc[] = [
 { id:'d1', name:'Employee Handbook 2026.pdf', size:4.2e6, pages:48, uploaded:d(3), opened:d(0,8), status:'ready', type:'Policy', tone:'#536B55', sections:[
  {title:'Welcome and values',page:1,text:'Folio Labs hires for curiosity and judgment. This handbook describes how we work, what you can expect from us, and what we expect from you.'},
  {title:'Working hours and remote work',page:12,text:'Core collaboration hours are 10:00–15:00 local time. Employees may work remotely up to three days per week, and up to eight weeks per year from another country with manager approval.'},
  {title:'Benefits and wellbeing',page:24,text:'All full-time employees receive health cover from their first day, a €1,200 annual learning budget and a €50 monthly wellbeing allowance.'},
  {title:'Conduct and reporting',page:39,text:'Concerns can be raised with your manager, People Operations or the confidential ethics line. Retaliation against anyone raising a concern in good faith is prohibited.'}]},
 { id:'d2', name:'Software Requirements Specification.pdf', size:2.8e6, pages:36, uploaded:d(5), opened:d(1,16), status:'ready', type:'Technical', tone:'#D97757', sections:[
  {title:'Introduction and scope',page:1,text:'This specification defines the functional and non-functional requirements for the Orders Platform v2, covering web, mobile and partner API clients.'},
  {title:'Functional requirements',page:8,text:'FR-12: The system shall allow customers to amend an order until it enters fulfilment. FR-13: Amendments shall be reflected in the partner API within 30 seconds.'},
  {title:'Non-functional requirements',page:21,text:'The platform shall sustain 500 requests per second with a 95th percentile latency under 300 ms and 99.9% monthly availability.'},
  {title:'Acceptance criteria',page:32,text:'Each requirement is accepted when its linked test cases pass in staging and the product owner signs off in the release checklist.'}]},
 { id:'d3', name:'Annual Financial Report.pdf', size:9.6e6, pages:112, uploaded:d(9), opened:d(4,11), status:'ready', type:'Finance', tone:'#8A6D3B', sections:[
  {title:'Letter to shareholders',page:3,text:'Revenue grew 18% year over year to €84.2 million, driven by subscription renewals and expansion in the DACH region.'},
  {title:'Management discussion',page:22,text:'Operating margin improved from 9.1% to 12.4% as hosting costs fell 7% following the infrastructure migration completed in Q2.'},
  {title:'Consolidated statements',page:58,text:'Cash and equivalents closed the year at €31.5 million. Net debt remained zero throughout the period.'},
  {title:'Risk factors',page:97,text:'Principal risks include currency exposure, customer concentration (top ten customers represent 24% of revenue) and regulatory change.'}]},
 { id:'d4', name:'Research Paper - Machine Learning.pdf', size:1.7e6, pages:18, uploaded:d(12), opened:d(6,14), status:'ready', type:'Research', tone:'#4F5D75', sections:[
  {title:'Abstract',page:1,text:'We study label noise in medical imaging datasets and show that a small trusted subset used for re-weighting recovers most of the lost accuracy.'},
  {title:'Method',page:5,text:'Our approach estimates per-sample reliability with a held-out clean set of 500 images, then down-weights samples with high disagreement across training epochs.'},
  {title:'Results',page:11,text:'On three benchmarks, the method improves top-1 accuracy by 3.4 points on average under 40% symmetric noise, compared with the strongest baseline.'},
  {title:'Limitations',page:15,text:'Results depend on the availability of a clean subset; performance degrades when annotator bias, rather than random noise, dominates.'}]},
 { id:'d5', name:'Company Leave Policy.pdf', size:0.6e6, pages:9, uploaded:d(1), opened:d(1,10), status:'processing', type:'Policy', tone:'#7A5C73', sections:[
  {title:'Annual leave',page:2,text:'Full-time employees accrue 27 days of paid annual leave per calendar year. Up to five unused days may be carried over until 31 March.'},
  {title:'Parental leave',page:5,text:'Primary caregivers receive 20 weeks of fully paid leave; secondary caregivers receive 8 weeks. Leave may be taken flexibly within 12 months.'},
  {title:'Sick leave',page:7,text:'A medical certificate is required from the third consecutive day of absence.'}]},
 { id:'d6', name:'Database Design Documentation.pdf', size:3.4e6, pages:54, uploaded:d(20), opened:d(11,13), status:'ready', type:'Technical', tone:'#3F6C6F', sections:[
  {title:'Entity overview',page:2,text:'The schema contains 42 tables grouped into accounts, orders, catalogue and billing domains. All primary keys are UUIDv7.'},
  {title:'Indexing strategy',page:17,text:'Composite indexes cover the most common order lookups. Partial indexes are used for soft-deleted rows to keep scans small.'},
  {title:'Migrations and backups',page:41,text:'Migrations run through a forward-only pipeline. Point-in-time recovery is enabled with a 14-day retention window.'}]},
]
export const mockActivity: Activity[] = [
 {id:'a1',kind:'open',docId:'d1',label:'Opened Employee Handbook 2026',at:d(0,8)},
 {id:'a2',kind:'chat',docId:'d2',label:'Asked “Which requirements cover the partner API?”',at:d(1,17)},
 {id:'a3',kind:'upload',docId:'d5',label:'Uploaded Company Leave Policy',at:d(1,10)},
 {id:'a4',kind:'open',docId:'d3',label:'Opened Annual Financial Report',at:d(4,11)},
 {id:'a5',kind:'chat',docId:'d4',label:'Asked “What are the limitations of this method?”',at:d(6,14)},
 {id:'a6',kind:'upload',docId:'d1',label:'Uploaded Employee Handbook 2026',at:d(3)},
 {id:'a7',kind:'open',docId:'d6',label:'Opened Database Design Documentation',at:d(11,13)},
]
export const suggestions = ['Summarize this document.','What are the key findings?','Explain the important points.','Find specific information.']
export const recentQuestions = ['What is the remote work policy?','How did operating margin change this year?','Which requirements cover the partner API?']

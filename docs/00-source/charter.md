PROJECT CHARTER

BEAUTY SALON MANAGEMENT SYSTEM

Software Project Management — Practical Exercise No. 2

0. Information and Approval

  ----------------------------------- --------------------------------------------
  Item                                Details

  Project name                        Beauty Salon Management System

  Project code                        SAMS-2026

  Charter date                        06/09/2026

  Version                             v1.0

  Referenced Business Case            Not provided in the project topic document
  ----------------------------------- --------------------------------------------

Version History

  ----------------- ----------------- ----------------- -----------------
  Version           Date              Author            Changes

  1.0               06/09/2026        Project team      First release
  ----------------- ----------------- ----------------- -----------------

Approval and Authorization

  ------------------------------ ------------------ -------------- -------------- --------------
  Role                           Full name          Title          Signature      Date

  Project Sponsor                Đặng Chiều Phổng                                 

  Project Manager                Hồ Tuấn Hùng                                     

  Business Unit Representative   Thái Tuấn Việt                                   

  IT Representative              Cao Đình Thức                                    
  ------------------------------ ------------------ -------------- -------------- --------------

1. Project Purpose / Justification

The system is built to help customers book beauty salon/spa services online, reducing waiting time when visiting in person. Users can register, log in, view information about salons/spas, services, and consultants/beauticians, select services, and book appointments for their desired date and time. The system also supports viewing booked appointments and sending feedback after using the service.

2. Objectives and Success Criteria

2.1 Project Objectives

  -------------- ------------------- -------------------- ------------------------------------------------------------------------------------------ -----------------
  #              Objective           Metric               Target                                                                                     Evaluation time

  O-1            Business            Booking function     Users can select a salon, services, a beautician, and a date/time to book an appointment   UAT

  O-2            Technical/Quality   Functional testing   All Must-have functions pass testing/UAT, with no unresolved Major/Critical defects        UAT

  O-3            Schedule/Cost       Project schedule     Complete all milestones within the approved timeline and budget                            Project closure
  -------------- ------------------- -------------------- ------------------------------------------------------------------------------------------ -----------------

2.2 Project Acceptance Criteria

☐ Users can register and log in with a personal account.

☐ Users can view salons/spas, services, and the list of beauticians/consultants.

☐ Users can select multiple services and book appointments for their desired date and time.

☐ Users can view the list of their booked appointments.

☐ Users can submit feedback.

☐ The user manual and handover record are completed.

2.3 Constraint Priorities

  ----------------------- ----------------------- ----------------------------------------------------
  Constraint              Rank (1–4)              Notes

  Scope                   2                       Prioritize completing the core functions.

  Time                    1                       Adhere to the project milestone schedule.

  Cost                    4                       Stay within the approved budget.

  Quality                 3                       Ensure the system works according to requirements.
  ----------------------- ----------------------- ----------------------------------------------------

3. High-Level Requirements

3.1 Functional Requirements

  ----------------- -------------------------------------------------------------------------- ----------------- -----------------
  ID                Requirement                                                                Proposed by       MoSCoW

  HR-1              User account registration and login                                        Customer          Must

  HR-2              View salons/spas, services, and beautician/consultant information          Customer          Must

  HR-3              Book multiple services, choose a beautician, and schedule an appointment   Customer          Must

  HR-4              View the list of booked appointments                                       Customer          Must

  HR-5              Submit feedback                                                            Customer          Should

  HR-6              Purchase beauty products online                                            Customer          Could
  ----------------- -------------------------------------------------------------------------- ----------------- -----------------

3.2 Non-Functional Requirements

  ----------------------- ----------------------- ------------------------------------------------------------------------------------------------------------------
  ID                      Type                    Requirement

  NFR-1                   Performance             Key operations such as login, viewing services, and booking appointments have response times suitable for users.

  NFR-2                   Security                Account and login information must be protected; users can only access data belonging to their own account.

  NFR-3                   Availability            The system can serve users during the planned operating hours.

  NFR-4                   Compatibility           The web application runs on Windows computers and modern web browsers.

  NFR-5                   Legal Compliance        User data is processed in accordance with the regulations/policies required by the deploying organization.
  ----------------------- ----------------------- ------------------------------------------------------------------------------------------------------------------

4. High-Level Scope

4.1 Product Description

The Beauty Salon Management System is a web application that helps customers register accounts, log in, view salons/spas and services, choose a beautician/consultant, book appointments, view booked appointments, and submit feedback. The source document also mentions the ability to purchase beauty products online.

4.2 Scope Boundaries

  ---------------------------------------------------------- -------------------------------------------------------------------------
  In Scope                                                   Out of Scope

  User registration/login                                    In-depth administration functions not described in the source document.

  View salons/spas, services, beauticians/consultants        External system integrations not described.

  Book appointments by service, beautician, date, and time   Additional features beyond the approved requirements.

  View appointments                                          Hardware upgrades/support outside the software scope.

  Feedback                                                   

  Purchase beauty products online (if implemented)           
  ---------------------------------------------------------- -------------------------------------------------------------------------

4.3 Key Deliverables

  ----------------- ------------------------------------------- ----------------------------------------------- ---------------------------------
  #                 Deliverable                                 Description                                     Accepted by

  D1                Software Requirements Specification (SRS)   Functional and non-functional requirements      Business Representative/PM

  D2                System design document                      Design at a level appropriate for the project   PM/IT Representative

  D3                Software release 1.0                        The developed version of the system             Business Representative

  D4                Test cases & test report                    System testing results                          QA/PM

  D5                User manual                                 Guide for users on how to use the system        Business Representative

  D6                Training & handover record                  Confirmation of training and handover           Sponsor/Business Representative
  ----------------- ------------------------------------------- ----------------------------------------------- ---------------------------------

5. Milestone Schedule

  ----------------- --------------------------------- ----------------- ---------------------------------------------------------
  #                 Milestone                         Planned date      Completion criteria

  M1                Charter approved                  13/09/2026        Sponsor signature obtained

  M2                SRS signed off (baseline)         20/09/2026        SRS approved by stakeholders

  M3                System design completed           04/10/2026        Design document reviewed

  M4                Demo/MVP completed                25/10/2026        Demo runs the core functions

  M5                UAT ready                         08/11/2026        UAT test cases and UAT environment ready

  M6                UAT accepted                      22/11/2026        Must-have functions pass UAT

  M7                Go-live                           29/11/2026        System deployed and confirmed operational

  M8                Warranty ended & project closed   20/12/2026        Handover completed and Sponsor confirms project closure
  ----------------- --------------------------------- ----------------- ---------------------------------------------------------

Total estimated duration: approximately 3.5 months, from 06/09/2026 to 20/12/2026.

6. Summary Budget

  ----------------------------- ----------------------- -----------------------
  Item                          Amount (VND)            %

  Personnel                     24.000.000              60%

  Software licenses and tools   2.000.000               5%

  Infrastructure                4.000.000               10%

  Training and deployment       4.000.000               10%

  Contingency                   6.000.000               15%

  Total approved budget         40.000.000              100%
  ----------------------------- ----------------------- -----------------------

Funding source: Project budget. Threshold requiring additional approval: exceeding 10% of the total approved budget.

7. Assumptions, Constraints, Dependencies

7.1 Assumptions

  ----------------- --------------------------------------------------------------------------------------- ------------------------- -----------------------
  ID                Assumption                                                                              Confirmed by              Confirmation deadline

  A1                The Business Representative provides information on the booking process and services.   Business Representative   20/09/2026

  A2                Project members have enough time to participate as planned.                             Project Manager           13/09/2026

  A3                The development environment and computers meet the technical requirements.              IT Representative         20/09/2026
  ----------------- --------------------------------------------------------------------------------------- ------------------------- -----------------------

7.2 Constraints

  ----------------------- ------------------------------------------------------------------------------------ -----------------------
  ID                      Constraint                                                                           Type

  C1                      Must be completed according to the approved milestones.                              Time

  C2                      Total cost must not exceed the approved budget unless approved by the Sponsor.       Budget

  C3                      The source document specifies ASP.NET/C# and a Windows environment for the system.   Technology
  ----------------------- ------------------------------------------------------------------------------------ -----------------------

7.3 Dependencies

  ----------------- --------------------------------------------------------------- ------------------------- ------------------------------
  ID                Depends on                                                      Responsible party         Impact if delayed

  DP1               Information on salons/spas, services, beauticians/consultants   Business Representative   Delays SRS and testing

  DP2               Development and deployment environment                          IT Representative         Delays demo/UAT/go-live

  DP3               Approval of baseline documents                                  Sponsor/PM                Delays subsequent milestones
  ----------------- --------------------------------------------------------------- ------------------------- ------------------------------

8. Initial High-Level Risks

  ----------- --------------------------------------------------------------------------------------- ------------ ----------- ---------------------------------------------------------------- -----------
  ID          Risk description                                                                        Likelihood   Impact      Initial response                                                 Owner

  R1          If business requirements change, scope and schedule may be affected.                    Medium       High        Baseline the SRS and apply a change control process.             PM

  R2          If the technical environment is not ready, the demo/UAT may be delayed.                 Low          High        Check the environment early and have a contingency plan.         Tech Lead

  R3          If the booking function has defects, user experience and acceptance will be affected.   Medium       High        Test early and prioritize Must-have functions.                   QA

  R4          If user data is not well protected, security risks will arise.                          Low          High        Control access permissions and perform basic security testing.   Tech Lead
  ----------- --------------------------------------------------------------------------------------- ------------ ----------- ---------------------------------------------------------------- -----------

9. Stakeholders

  ------------------------- ------------------------------------------------------------------------------ ----------- ---------------- ------------------------------ ---------------------
  Stakeholder               Role / Interest                                                                Power       Interest level   Engagement strategy            Frequency

  Project Sponsor           Provides funding, approves, and decides on matters beyond the PM's authority   High        High             Manage closely                 Monthly / as needed

  Project Manager           Coordinates and manages the project                                            High        High             Manage closely                 Weekly

  Business Representative   Provides requirements and acceptance                                           High        High             Manage closely                 Weekly

  IT Representative         Provides technical and environment support                                     High        High             Keep satisfied / collaborate   Weekly

  Customer / User           Uses the system and gives feedback                                             Low         High             Keep informed                  Per demo/UAT round
  ------------------------- ------------------------------------------------------------------------------ ----------- ---------------- ------------------------------ ---------------------

10. Project Organization and Authority

10.1 Project Manager

  ----------------------------------- ------------------------------------------------------------------------------------------------------------------------------------------------
  Item                                Details

  Full name                           [Not provided]

  Level of involvement                100% of project time

  Reports to                          Project Sponsor

  Budget authority                    May approve expenditures of up to VND 2,000,000 per occasion within the approved budget; amounts above this must be submitted to the Sponsor.

  Staffing authority                  May coordinate work within the team; adding or removing team members requires Sponsor approval.

  Scope authority                     May approve changes affecting ≤ 3 person-days; larger changes must go through the Change Control/Sponsor mechanism.

  Technical authority                 May coordinate technical decisions within the approved design scope; major architecture changes must be reviewed by the Tech Lead and Sponsor.
  ----------------------------------- ------------------------------------------------------------------------------------------------------------------------------------------------

10.2 Project Team Structure

  ------------------------------------- ---------------- ---------------- -------------- ------------------------------------------------------------------------------------
  Role                                  Full name        Unit             % time         Key responsibilities

  Sponsor                               [Not provided]   [Not provided]   As needed      Provides funding, removes roadblocks, decides on matters beyond the PM's authority

  Project Manager                       [Not provided]   Project team     100%           Manages scope, schedule, cost, and risks

  Business Analyst                      [Not provided]   Project team     50%            Gathers/analyzes requirements

  Technical Lead / Architect            [Not provided]   Project team     50%            Technical design and direction

  Developers                            [Not provided]   Project team     100%           Software development

  QA / Tester                           [Not provided]   Project team     50%            Writes test cases and performs testing

  UI/UX Designer                        [Not provided]   Project team     30%            User interface design

  User Representative (Product Owner)   [Not provided]   Business unit    30%            Provides feedback and business acceptance

  DevOps / Operations                   [Not provided]   IT               20%            Environment and deployment
  ------------------------------------- ---------------- ---------------- -------------- ------------------------------------------------------------------------------------

10.3 RACI Matrix for Key Decisions

  --------------------------------- ---------- ---------- ---------- ----------- ---------- ----------
  Activity / decision               Sponsor    PM         BA         Tech Lead   QA         User

  Charter approval                  A          R          C          C           I          C

  SRS sign-off (baseline)           I          R          R          C           C          A

  Approval of major scope changes   A          R          C          C           I          C

  Go-live go/no-go decision         A          R          C          C           R          C

  Handover acceptance               A          R          C          I           C          R
  --------------------------------- ---------- ---------- ---------- ----------- ---------- ----------

11. Project Management Approach

  -------------------------------------- ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  Item                                   Details

  Lifecycle model                        ☑ Waterfall ☐ Iterative ☐ Agile ☐ Hybrid

  Rationale                              The project topic document describes Waterfall as a linear, sequential model; the project suits an approach that goes from requirements → design → development → testing → deployment.

  Iteration cycle                        Sprints are not applied; control is by phases/milestones.

  Management tools                       GitHub Projects / Trello / MS Project (team's choice).

  Source code & environment management   Git/GitHub; development environment per the ASP.NET/C# and Windows requirements in the source document.

  Definition of Done                     The function is developed, passes testing, related documents are updated, and it is accepted by the authorized party.
  -------------------------------------- ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

12. Reporting and Issue Escalation Mechanism

12.1 Communication Cadence

  ----------------- ----------------- ---------------------- ----------------------
  Activity          Frequency         Participants           Output

  Team meeting      Daily             Project team           Progress/issue notes

  Progress report   Weekly            PM → Sponsor           Status report

  Review meeting    Monthly           Sponsor + team leads   Minutes, decisions

  Demo / Review     Per milestone     Team + users           Feedback recorded
  ----------------- ----------------- ---------------------- ----------------------

12.2 Escalation Ladder

  ----------------- ----------------- ----------------------------------------------------------------- -------------------------
  Level             Handler           Issue type                                                        Committed response time

  1                 Team Lead         Technical issues within the team                                  24 hours

  2                 Project Manager   Schedule impact ≤ 3 person-days, resource conflicts               48 hours

  3                 Sponsor           Budget overrun, major scope changes, cross-department conflicts   5 business days
  ----------------- ----------------- ----------------------------------------------------------------- -------------------------

12.3 Change Control Process (Summary)

Stakeholder proposes a change → PM/BA records it → impact on scope, time, cost, and quality is assessed → PM approves if within authority → submitted to Sponsor if above threshold → baseline/documents updated → project team notified.

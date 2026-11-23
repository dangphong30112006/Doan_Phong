PHÂN RÃ CÔNG VIỆC, NETWORK DIAGRAM VÀ ƯỚC LƯỢNG PERT

Beauty Salon Management System (SAMS-2026)

1. Cơ sở và giả định

-   Nguồn: Project Charter v1.0 (06/09/2026 – 20/12/2026, 105 ngày, mô hình Waterfall, 8 mốc M1–M8) và sơ đồ WBS 6 nhóm công việc.

-   Hoạt động: mỗi ô lá của WBS là một hoạt động, đánh mã theo số nhóm (ví dụ 3.2 = Database Design). Quan hệ phụ thuộc là Finish-to-Start, sắp xếp theo trình tự Waterfall: Requirements → Design → Development → Testing → Deployment.

-   Đơn vị thời gian: ngày lịch, tính từ ngày 0 = 06/09/2026.

-   Ước lượng PERT: O (lạc quan), M (khả dĩ nhất), P (bi quan) là ước lượng của nhóm do Charter không cho số liệu này; các giá trị được chọn để khớp với các mốc trong Charter. te = (O + 4M + P)/6, σ² = ((P − O)/6)².

-   Công việc LOE: 1.3 Budget Tracking, 1.4 Risk Management, 1.5 Status Reporting diễn ra suốt dự án, không có thời gian cố định nên được liệt kê trong bảng nhưng không đưa vào network và không tính vào đường găng.

2. Bảng phân rã công việc (theo mẫu)

Cột Activity duration là te (ngày). Early start (ES) = max Early finish của các hoạt động đứng trước; Early finish (EF) = ES + te. Mã đỏ là hoạt động nằm trên đường găng.

  ----------------------------------------------------------------------------------------------------------------------------------------
  Activity                     Task name                           Dependency      Activity duration (days)   Early start   Early finish
  ---------------------------- ----------------------------------- --------------- -------------------------- ------------- --------------
  1. Project Management                                                                                                     

  1.1                          Project Charter                     None            7.0                        0.0           7.0

  1.2                          Detailed Schedule                   1.1             3.0                        7.0           10.0

  1.3                          Budget Tracking (LOE)               1.1             Suốt dự án                 7.0           96.2

  1.4                          Risk Management (LOE)               1.1             Suốt dự án                 7.0           96.2

  1.5                          Status Reporting (LOE)              1.1             Suốt dự án                 7.0           96.2

  2. Requirements & Analysis                                                                                                

  2.1                          Stakeholder Interviews              1.1             2.0                        7.0           9.0

  2.2                          Functional Requirements             2.1             2.2                        9.0           11.2

  2.3                          Non-Functional Requirements         2.1             2.0                        9.0           11.0

  2.4                          User Stories                        2.1             2.0                        9.0           11.0

  2.5                          Requirements Specification (SRS)    2.2, 2.3, 2.4   3.0                        11.2          14.2

  3. System Design                                                                                                          

  3.1                          System Architecture                 3.5             4.0                        16.2          20.2

  3.2                          Database Design (ERD)               3.1             6.0                        20.2          26.2

  3.3                          UI/UX Design (Wireframes/Mockups)   2.5             10.3                       14.2          24.5

  3.4                          API Design                          3.1             5.2                        20.2          25.3

  3.5                          Technology Stack Selection          1.2, 2.5        2.0                        14.2          16.2

  4. Software Development                                                                                                   

  4.1                          Front-end Development               3.3, 3.4        12.3                       25.3          37.7

  4.2                          Back-end Development                3.2, 3.4        12.3                       26.2          38.5

  4.3                          API Implementation                  4.2             6.0                        38.5          44.5

  4.4                          Module Integration                  4.1, 4.3        4.2                        44.5          48.7

  4.5                          Code Reviews                        4.4             3.0                        48.7          51.7

  5. Testing & QA                                                                                                           

  5.1                          Testing Planning                    2.5             4.2                        14.2          18.3

  5.2                          Unit Testing                        4.1, 4.3, 5.1   4.0                        44.5          48.5

  5.3                          Integration Testing                 4.4, 5.2        4.2                        48.7          52.8

  5.4                          System Testing                      4.5, 5.3        6.2                        52.8          59.0

  5.5                          User Acceptance Testing (UAT)       5.4             7.0                        59.0          66.0

  5.6                          Bug Tracking & Resolution           5.5             6.2                        66.0          72.2

  6. Deployment & Handover                                                                                                  

  6.1                          Deployment Strategy                 3.1             3.0                        20.2          23.2

  6.2                          Server Setup                        6.1             4.3                        23.2          27.5

  6.3                          Data Migration (if needed)          4.2, 6.2        3.2                        38.5          41.7

  6.4                          Go-Live                             5.6, 6.3, 6.5   3.0                        72.2          75.2

  6.5                          User Training                       5.4, 6.2        4.2                        59.0          63.2

  6.6                          Handover Documentation              6.4             5.0                        75.2          80.2

  6.7                          Post-Launch Support                 6.4             21.0                       75.2          96.2
  ----------------------------------------------------------------------------------------------------------------------------------------

3. Network diagram (AON) — đường găng tô đỏ

[Network diagram AON]

4. Bảng ước lượng PERT và thời gian dự trữ

O, M, P tính bằng ngày. CP = hoạt động trên đường găng (Slack = 0).

  -------------------------------------------------------------------------------------------------------------------------------
  ID    Activity                            Dependency      O    M    P    te     σ²     ES     EF     LS     LF     Slack   CP
  ----- ----------------------------------- --------------- ---- ---- ---- ------ ------ ------ ------ ------ ------ ------- ----
  1.1   Project Charter                     None            5    7    9    7.0    0.44   0.0    7.0    0.0    7.0    0.0     ✔

  1.2   Detailed Schedule                   1.1             2    3    4    3.0    0.11   7.0    10.0   11.2   14.2   4.2     

  2.1   Stakeholder Interviews              1.1             1    2    3    2.0    0.11   7.0    9.0    7.0    9.0    0.0     ✔

  2.2   Functional Requirements             2.1             1    2    4    2.2    0.25   9.0    11.2   9.0    11.2   0.0     ✔

  2.3   Non-Functional Requirements         2.1             1    2    3    2.0    0.11   9.0    11.0   9.2    11.2   0.2     

  2.4   User Stories                        2.1             1    2    3    2.0    0.11   9.0    11.0   9.2    11.2   0.2     

  2.5   Requirements Specification (SRS)    2.2, 2.3, 2.4   2    3    4    3.0    0.11   11.2   14.2   11.2   14.2   0.0     ✔

  3.1   System Architecture                 3.5             3    4    5    4.0    0.11   16.2   20.2   16.2   20.2   0.0     ✔

  3.2   Database Design (ERD)               3.1             4    6    8    6.0    0.44   20.2   26.2   20.2   26.2   0.0     ✔

  3.3   UI/UX Design (Wireframes/Mockups)   2.5             8    10   14   10.3   1.00   14.2   24.5   21.8   32.2   7.7     

  3.4   API Design                          3.1             4    5    7    5.2    0.25   20.2   25.3   21.0   26.2   0.8     

  3.5   Technology Stack Selection          1.2, 2.5        1    2    3    2.0    0.11   14.2   16.2   14.2   16.2   0.0     ✔

  4.1   Front-end Development               3.3, 3.4        10   12   16   12.3   1.00   25.3   37.7   32.2   44.5   6.8     

  4.2   Back-end Development                3.2, 3.4        10   12   16   12.3   1.00   26.2   38.5   26.2   38.5   0.0     ✔

  4.3   API Implementation                  4.2             4    6    8    6.0    0.44   38.5   44.5   38.5   44.5   0.0     ✔

  4.4   Module Integration                  4.1, 4.3        3    4    6    4.2    0.25   44.5   48.7   44.5   48.7   0.0     ✔

  4.5   Code Reviews                        4.4             2    3    4    3.0    0.11   48.7   51.7   49.8   52.8   1.2     

  5.1   Testing Planning                    2.5             3    4    6    4.2    0.25   14.2   18.3   40.5   44.7   26.3    

  5.2   Unit Testing                        4.1, 4.3, 5.1   3    4    5    4.0    0.11   44.5   48.5   44.7   48.7   0.2     

  5.3   Integration Testing                 4.4, 5.2        3    4    6    4.2    0.25   48.7   52.8   48.7   52.8   0.0     ✔

  5.4   System Testing                      4.5, 5.3        5    6    8    6.2    0.25   52.8   59.0   52.8   59.0   0.0     ✔

  5.5   User Acceptance Testing (UAT)       5.4             5    7    9    7.0    0.44   59.0   66.0   59.0   66.0   0.0     ✔

  5.6   Bug Tracking & Resolution           5.5             4    6    9    6.2    0.69   66.0   72.2   66.0   72.2   0.0     ✔

  6.1   Deployment Strategy                 3.1             2    3    4    3.0    0.11   20.2   23.2   60.7   63.7   40.5    

  6.2   Server Setup                        6.1             3    4    7    4.3    0.44   23.2   27.5   63.7   68.0   40.5    

  6.3   Data Migration (if needed)          4.2, 6.2        2    3    5    3.2    0.25   38.5   41.7   69.0   72.2   30.5    

  6.4   Go-Live                             5.6, 6.3, 6.5   2    3    4    3.0    0.11   72.2   75.2   72.2   75.2   0.0     ✔

  6.5   User Training                       5.4, 6.2        3    4    6    4.2    0.25   59.0   63.2   68.0   72.2   9.0     

  6.6   Handover Documentation              6.4             3    5    7    5.0    0.44   75.2   80.2   91.2   96.2   16.0    

  6.7   Post-Launch Support                 6.4             18   21   24   21.0   1.00   75.2   96.2   75.2   96.2   0.0     ✔
  -------------------------------------------------------------------------------------------------------------------------------

5. Kết quả PERT

5.1 Đường găng và thời gian hoàn thành dự án

Đường găng: 1.1 → 2.1 → 2.2 → 2.5 → 3.5 → 3.1 → 3.2 → 4.2 → 4.3 → 4.4 → 5.3 → 5.4 → 5.5 → 5.6 → 6.4 → 6.7

Thời gian kỳ vọng: TE = Σte = 96.2 ngày (≈ 13.7 tuần), dự kiến kết thúc khoảng 11/12/2026, sớm hơn mốc đóng dự án 20/12/2026 (ngày 105) khoảng 8.8 ngày.

Độ lệch chuẩn: σ² = Σσ² (đường găng) = 6.03 → σ = √6.03 = 2.46 ngày.

Xác suất hoàn thành đúng hạn (≤ 105 ngày): Z = (105 − 96.2) / 2.46 = 3.60 → P ≈ >99.9%.

5.2 Khoảng tin cậy của thời gian hoàn thành

  ---------------------------------------------------------------------------------------------
  Mức tin cậy         Khoảng thời gian (ngày)   Thời gian hoàn thành (ngày)   Ngày lịch
  ------------------- ------------------------- ----------------------------- -----------------
  50% (kỳ vọng)       —                         96.2                          11/12/2026

  68% (±1σ)           93.7 – 98.6               98.6                          14/12/2026

  90%                 —                         99.3                          14/12/2026

  95% (±1.96σ)        91.4 – 101.0              101.0                         16/12/2026

  99%                 —                         101.9                         17/12/2026

  99.7% (±3σ)         88.8 – 103.5              103.5                         19/12/2026
  ---------------------------------------------------------------------------------------------

5.3 So sánh với các mốc trong Project Charter

Mỗi mốc nằm trên đường găng nên xác suất tính theo phân phối chuẩn: Z = (ngày kế hoạch − EF) / σ của đoạn đường găng đến mốc đó.

  ----------------------------------------------------------------------------------------------------------------------------------------------------
  Mốc   Nội dung (Charter)                Hoạt động   Kế hoạch Charter (ngày)   PERT: EF (ngày)   Ngày lịch PERT   σ đường găng   z       P(kịp mốc)
  ----- --------------------------------- ----------- ------------------------- ----------------- ---------------- -------------- ------- ------------
  M1    Charter approved                  1.1         7 (13/09)                 7.0               13/09/2026       0.67           0.00    50.0%

  M2    SRS signed off (baseline)         2.5         14 (20/09)                14.2              20/09/2026       0.96           -0.17   43.1%

  M3    System design completed           3.2         28 (04/10)                26.2              02/10/2026       1.26           1.46    92.7%

  M4    Demo/MVP completed                4.4         49 (25/10)                48.7              25/10/2026       1.81           0.18    57.3%

  M5    UAT ready                         5.4         63 (08/11)                59.0              04/11/2026       1.94           2.06    98.0%

  M6    UAT accepted                      5.6         77 (22/11)                72.2              17/11/2026       2.22           2.18    98.5%

  M7    Go-live                           6.4         84 (29/11)                75.2              20/11/2026       2.24           3.94    >99.9%

  M8    Warranty ended & project closed   6.7         105 (20/12)               96.2              11/12/2026       2.46           3.60    >99.9%
  ----------------------------------------------------------------------------------------------------------------------------------------------------

6. Nhận xét

-   Lịch tổng thể dư khoảng 9 ngày so với Charter. Hai mốc có rủi ro cao nhất là M2 (SRS sign-off, xác suất khoảng 43%) và M4 (Demo/MVP, khoảng 57%), vì khoảng cách giữa các mốc đầu dự án rất ngắn.

-   Đường găng đi qua Requirements → Design (kiến trúc, ERD) → Back-end/API → Integration → các mức Testing → UAT → sửa lỗi → Go-Live → Post-Launch Support. Đây là nơi cần theo dõi sát nhất; việc chậm bất kỳ hoạt động nào trên đường này làm chậm cả dự án.

-   Các hoạt động gần găng (Slack ≤ 1.2 ngày): 2.3 Non-Functional Requirements, 2.4 User Stories, 3.4 API Design, 4.5 Code Reviews, 5.2 Unit Testing. Chúng có thể trở thành găng nếu bị trễ.

-   Các nhánh có Slack lớn (5.1 Testing Planning, 6.1 Deployment Strategy, 6.2 Server Setup, 6.3 Data Migration) có thể điều chỉnh nguồn lực sang đường găng khi cần.

-   Phép tính xác suất dựa trên đường găng và giả định các hoạt động độc lập; thực tế các nhánh gần găng có thể làm thời gian thực tế dài hơn một chút.

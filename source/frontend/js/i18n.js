const LANGUAGE_KEY = 'wealthflow.language';
const translations = new Map(Object.entries({
  'Điều hướng chính': 'Main navigation',
  'Tính năng': 'Features',
  'Cách hoạt động': 'How it works',
  'Về WealthFlow': 'About WealthFlow',
  'Đăng nhập': 'Sign in',
  'Đăng ký': 'Sign up',
  'Bắt đầu miễn phí': 'Get started for free',
  'Mở menu': 'Open menu',
  'NỀN TẢNG QUẢN LÝ TÀI CHÍNH CÁ NHÂN': 'PERSONAL FINANCE MANAGEMENT PLATFORM',
  'Nắm rõ dòng tiền.': 'Understand your cash flow.',
  'Xây dựng tương lai': 'Build your financial',
  'tài chính của bạn.': 'future.',
  'Không chỉ ghi lại thu chi. WealthFlow giúp bạn theo dõi toàn bộ tài sản, kiểm soát ngân sách, quản lý nợ và tiến gần hơn đến những mục tiêu quan trọng.': 'More than expense tracking. WealthFlow helps you monitor your assets, manage budgets and debt, and get closer to your financial goals.',
  'Khám phá WealthFlow': 'Explore WealthFlow',
  'Quản lý đa ví': 'Manage multiple wallets',
  'Theo dõi tài sản ròng': 'Track net worth',
  'Dữ liệu do bạn kiểm soát': 'Your data, under your control',
  'Tổng quan tài chính': 'Financial overview',
  'Tài sản ròng của bạn': 'Your net worth',
  'Biến động tài sản 6 tháng gần nhất': 'Net worth over the last 6 months',
  'Thu nhập': 'Income',
  'Chi tiêu': 'Expenses',
  'Tháng này': 'This month',
  '↑ Tháng này': '↑ This month',
  'Đang kiểm soát': 'Under control',
  '↘ Đang kiểm soát': '↘ Under control',
  'Thg 5': 'May',
  'Thg 6': 'June',
  'Thg 7': 'July',
  'Thg 8': 'August',
  'Thg 9': 'September',
  'Thg 10': 'October',
  'Mục tiêu tích lũy': 'Savings goal',
  'Đã đạt 75% mục tiêu': '75% of goal reached',
  'Sức khỏe tài chính': 'Financial health',
  'Đang cải thiện': 'Improving',
  'Thấu hiểu tài chính của bạn từ mọi góc nhìn': 'Understand your finances from every angle',
  'Dòng tiền': 'Cash flow',
  'Tài sản': 'Assets',
  'Mục tiêu': 'Goals',
  'Tăng trưởng': 'Growth',
  'TẤT CẢ TRONG MỘT NỀN TẢNG': 'EVERYTHING IN ONE PLATFORM',
  'Mọi công cụ tài chính': 'Every financial tool',
  'trong tầm tay bạn.': 'at your fingertips.',
  'Từ khoản chi nhỏ mỗi ngày đến bức tranh tài sản dài hạn, mọi thứ đều có vị trí rõ ràng trong WealthFlow.': 'From everyday expenses to your long-term financial picture, everything has its place in WealthFlow.',
  'TỔNG QUAN': 'OVERVIEW',
  'Dashboard tài sản ròng': 'Net worth dashboard',
  'Biết tổng tài sản, nghĩa vụ nợ, dòng tiền và xu hướng tài chính chỉ với một màn hình.': 'See your assets, liabilities, cash flow, and financial trends at a glance.',
  'Ví & giao dịch': 'Wallets & transactions',
  'Quản lý tiền mặt, ngân hàng, ví điện tử, tiết kiệm; ghi nhận thu, chi và chuyển ví nội bộ.': 'Manage cash, bank accounts, e-wallets, and savings; record income, expenses, and transfers.',
  'Ngân sách thông minh': 'Smart budgets',
  'Giám sát từng danh mục, nhắc sớm ở 80% và khi vượt 100% hạn mức.': 'Track each category with alerts at 80% and when you exceed your limit.',
  'Mục tiêu tiết kiệm': 'Savings goals',
  'Đặt mục tiêu, phân bổ khoản tích lũy và theo dõi tiến độ theo thời gian.': 'Set goals, allocate savings, and track your progress over time.',
  'Vay, nợ & tài sản vàng': 'Loans, debt & gold assets',
  'Quản lý dư nợ gốc, lãi/phí, hạn trả và giá trị vàng đang tích lũy.': 'Manage loan balances, interest and fees, due dates, and the value of your gold.',
  'Báo cáo & đối soát': 'Reports & reconciliation',
  'Phân tích Cash Flow, Saving Rate, kiểm tra sổ sách và xuất dữ liệu CSV.': 'Analyze cash flow and savings rate, reconcile records, and export CSV data.',
  'ĐƠN GIẢN, CÓ HỆ THỐNG': 'SIMPLE AND STRUCTURED',
  'Từng bước nhỏ.': 'Small steps.',
  'Thay đổi lớn.': 'Big change.',
  'WealthFlow được thiết kế để việc theo dõi tài chính không còn là một công việc phức tạp.': 'WealthFlow makes tracking your finances simple.',
  'Khám phá giao diện': 'Explore the app',
  'Thiết lập nguồn tiền': 'Set up your accounts',
  'Thêm ví tiền mặt, ngân hàng, tiết kiệm và xác định số dư đầu kỳ.': 'Add cash, bank, and savings accounts, then set opening balances.',
  'Theo dõi & lập kế hoạch': 'Track & plan',
  'Ghi thu chi, thiết lập hạn mức, giao dịch định kỳ và khoản vay.': 'Record income and expenses, set budgets, and manage recurring transactions and loans.',
  'Đánh giá & phát triển': 'Review & grow',
  'Quan sát tài sản ròng, tỷ lệ tiết kiệm và điều chỉnh mục tiêu phù hợp.': 'Track your net worth and savings rate, then adjust your goals.',
  'TỪ THEO DÕI ĐẾN LÀM CHỦ': 'FROM TRACKING TO TAKING CONTROL',
  'Tài chính tốt hơn': 'Better finances',
  'bắt đầu từ sự rõ ràng.': 'start with clarity.',
  'WealthFlow hướng đến sinh viên, người mới đi làm, freelancer và người muốn chủ động kiểm soát thu chi, nợ và tài sản tích lũy. Đây là công cụ ghi chép và phân tích tài chính, không phải dịch vụ ngân hàng hay cấp tín dụng.': 'WealthFlow is designed for students, professionals, freelancers, and anyone who wants to take control of their income, expenses, debt, and savings. It is a financial tracking and analysis tool, not a banking or lending service.',
  'Tạo tài khoản miễn phí': 'Create a free account',
  'BẮT ĐẦU TỪ HÔM NAY': 'GET STARTED TODAY',
  'Mỗi quyết định tốt là': 'Every good decision is',
  'một bước đến tự do tài chính.': 'a step toward financial freedom.',
  'Nhìn rõ hiện tại. Lập kế hoạch thông minh hơn cho ngày mai.': 'See where you are. Plan smarter for tomorrow.',
  'Bắt đầu với WealthFlow': 'Get started with WealthFlow',
  'Bắt đầu với WealthFlow →': 'Get started with WealthFlow →',
  'Phát triển bởi nhóm VOZ': 'Developed by the VOZ team',
  'CHÀO MỪNG ĐẾN WEALTHFLOW': 'WELCOME TO WEALTHFLOW',
  'Đăng nhập tài khoản': 'Sign in to your account',
  'Đăng nhập để tiếp tục hoặc tạo tài khoản mới để bắt đầu.': 'Sign in to continue, or create an account to get started.',
  'Họ và tên': 'Full name',
  'Mã OTP trong email': 'Email verification code',
  'Gửi lại mã OTP': 'Resend code',
  'Mật khẩu': 'Password',
  'Nhập mật khẩu': 'Enter your password',
  'Hiện mật khẩu': 'Show password',
  'Ẩn mật khẩu': 'Hide password',
  'Quên mật khẩu?': 'Forgot password?',
  'Nhập lại mật khẩu': 'Confirm password',
  'Tiền cơ sở': 'Base currency',
  'Ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số; tối đa 72 byte.': 'At least 8 characters, including uppercase, lowercase, and a number; maximum 72 bytes.',
  'Việt Nam đồng': 'Vietnamese dong',
  'Đô la Mỹ': 'US dollar',
  'Đăng nhập →': 'Sign in →',
  '← Quay lại đăng nhập': '← Back to sign in',
  'Tổng quan': 'Overview',
  'Giao dịch': 'Transactions',
  'Giao dịch thu chi': 'Income & expenses',
  'Ví & tài khoản': 'Wallets & accounts',
  'Danh mục thu chi': 'Income & expense categories',
  'Ngân sách': 'Budgets',
  'Giao dịch định kỳ': 'Recurring transactions',
  'Định kỳ': 'Recurring',
  'Khoản vay & nợ': 'Loans & debt',
  'Tài sản vàng': 'Gold assets',
  'Báo cáo tài chính': 'Financial reports',
  'Đối soát & xuất CSV': 'Reconciliation & CSV export',
  'Trung tâm thông báo': 'Notifications',
  'Thông báo': 'Notifications',
  'Cài đặt & bảo mật': 'Settings & security',
  'QUẢN LÝ TÀI CHÍNH': 'FINANCIAL MANAGEMENT',
  'TÀI SẢN & TÍCH LŨY': 'ASSETS & SAVINGS',
  'PHÂN TÍCH & QUẢN LÝ': 'ANALYSIS & MANAGEMENT',
  'QUẢN TRỊ HỆ THỐNG': 'SYSTEM ADMINISTRATION',
  'QUẢN TRỊ': 'ADMINISTRATION',
  'Quay về người dùng': 'Back to user view',
  'Khu vực quản trị': 'Admin area',
  'Không gian cá nhân': 'Personal workspace',
  'Tìm giao dịch nhanh...': 'Quick transaction search...',
  'Tìm giao dịch': 'Search transactions',
  'Xem thông báo': 'View notifications',
  'Mở hồ sơ cá nhân': 'Open profile',
  'Tài khoản': 'Account',
  'Hồ sơ cá nhân': 'Personal profile',
  'Mở thanh điều hướng': 'Open navigation',
  'Thao tác': 'Action',
  'Đóng': 'Close',
  'THÔNG BÁO BẢO TRÌ HỆ THỐNG': 'SYSTEM MAINTENANCE NOTICE',
  'Tôi đã hiểu': 'Got it',
  'Đang đồng bộ dữ liệu từ máy chủ…': 'Syncing data from the server…',
  'Dữ liệu tài sản ròng, tài sản, nợ, mục tiêu và dòng tiền được tổng hợp từ API của tài khoản đang đăng nhập.': 'Net worth, assets, debt, goals, and cash flow are summarized from the signed-in account.',
  'Đang tải Dashboard…': 'Loading dashboard…',
  'Giao diện SPA sẽ thay vùng này bằng kết quả xác thực từ <code>/api/analytics/net-worth</code>; không sử dụng số liệu minh họa.': 'The app will replace this area with verified data from <code>/api/analytics/net-worth</code>; sample figures are not used.',
  'Quản lý thu chi, chuyển ví và lịch sử bút toán': 'Manage income, expenses, transfers, and transaction history',
  'Mọi nguồn tiền của bạn tại một nơi': 'All your accounts in one place',
  'Tổ chức thu nhập và chi tiêu có hệ thống': 'Organize income and expenses',
  'Theo dõi hạn mức và nhận diện rủi ro bội chi': 'Track budgets and spot overspending risks',
  'Không bỏ lỡ khoản thanh toán hoặc thu nhập thường xuyên': 'Never miss a recurring payment or income',
  'Theo dõi gốc, lãi/phí và lịch trả nợ': 'Track principal, interest, fees, and repayment schedules',
  'Đánh giá tài sản tích lũy ngoài ví': 'Track assets held outside your wallets',
  'Theo dõi những khoản bạn đang để dành': 'Track what you are saving for',
  'Hiểu dòng tiền và tỷ lệ tiết kiệm': 'Understand your cash flow and savings rate',
  'Kiểm tra tính nhất quán và lưu trữ báo cáo': 'Check consistency and archive reports',
  'Theo dõi các cảnh báo và nhắc nhở quan trọng': 'Track important alerts and reminders',
  'Hồ sơ, tiền cơ sở, bảo mật phiên đăng nhập': 'Profile, base currency, and session security',
  'Thống kê vĩ mô, không bao gồm dữ liệu tài chính cá nhân': 'Platform-wide statistics; personal financial data is excluded',
  'Trạng thái tài khoản và quyền truy cập': 'Account status and access control',
  'Thiết lập danh mục mẫu cho người dùng mới': 'Configure default categories for new users',
  'Soạn và gửi broadcast announcement': 'Compose and send system announcements',
  'Tham số vận hành và nhật ký quản trị': 'Operational settings and admin logs',
  'Bức tranh tài chính trong một màn hình': 'Your financial picture at a glance',
  'Giao dịch đã ghi nhận không sửa hoặc xóa trực tiếp; thao tác điều chỉnh phải tạo bút toán đảo và giao dịch thay thế.': 'Posted transactions cannot be edited or deleted directly. Adjustments require a reversing entry and a replacement transaction.',
  'Lịch sử giao dịch': 'Transaction history',
  'giao dịch đã ghi nhận không sửa hoặc xóa trực tiếp; thao tác điều chỉnh phải tạo bút toán đảo và giao dịch thay thế.': 'posted transactions cannot be edited or deleted directly. Adjustments require a reversing entry and a replacement transaction.',
  'Hạn kế tiếp': 'Next due date',
  'Theo dõi các khoản thu, chi và chuyển ví': 'Track income, expenses, and transfers',
  'Ghi giao dịch': 'Add transaction',
  'Chuyển ví': 'Transfer',
  'Thu nhập tháng': 'Monthly income',
  'Chi tiêu tháng': 'Monthly expenses',
  'Chuyển nội bộ': 'Internal transfers',
  'Giao dịch nháp': 'Draft transactions',
  'Không bao gồm tiền nhận vay': 'Excludes loan proceeds',
  'Không bao gồm khoản trả nợ gốc': 'Excludes principal repayments',
  'Không tính thu / chi': 'Not counted as income or expenses',
  'Chưa vào báo cáo': 'Not included in reports',
  'Lọc theo loại giao dịch · Tất cả': 'Filter by transaction type · All',
  'Tìm tên, mã, danh mục...': 'Search name, code, category...',
  'Tìm kiếm giao dịch': 'Search transactions',
  'Xuất CSV': 'Export CSV',
  'Nguyên tắc ghi sổ:': 'Accounting principle:',
  'Thông tin tài khoản cá nhân, đơn vị tiền tệ cơ sở và quản lý phiên đăng nhập.': 'Personal account details, base currency, and session management.',
  'Thông tin đăng ký và ưu tiên hiển thị': 'Registration details and display preferences',
  'Chỉnh sửa': 'Edit',
  'Chỉnh sửa danh mục': 'Edit category',
  'Lưu thay đổi': 'Save changes',
  'Ghi chú (không bắt buộc)': 'Note (optional)',
  'Tên danh mục': 'Category name',
  'Loại danh mục': 'Category type',
  'Loại danh mục: Thu nhập': 'Category type: Income',
  'Loại danh mục: Chi tiêu': 'Category type: Expense',
  'Thêm mô tả hoặc lưu ý cho danh mục': 'Add a description or note for this category',
  'Thêm ghi chú': 'Add note',
  'Chỉnh sửa danh mục': 'Edit category',
  'Lưu thay đổi': 'Save changes',
  'Ghi chú (không bắt buộc)': 'Note (optional)',
  'Tên danh mục': 'Category name',
  'Loại danh mục': 'Category type',
  'Loại danh mục: Thu nhập': 'Category type: Income',
  'Loại danh mục: Chi tiêu': 'Category type: Expense',
  'Thêm mô tả hoặc lưu ý cho danh mục': 'Add a description or note for this category',
  'Email': 'Email',
  'Đã đăng ký': 'Registered',
  'Chi tiết': 'Details',
  'Ngôn ngữ': 'Language',
  'Tiếng Việt (UTF-8) · cấu trúc sẵn sàng mở rộng i18n': 'English (UTF-8) · language preference is shared across the website',
  'Tài khoản & bảo mật': 'Account & security',
  'Quản lý mật khẩu và phiên đăng nhập': 'Manage your password and sign-in sessions',
  'Đổi mật khẩu': 'Change password',
  'Xác nhận mật khẩu cũ, thu hồi phiên khác.': 'Confirm your current password and revoke other sessions.',
  'Thiết lập': 'Configure',
  'Phiên đăng nhập': 'Sign-in session',
  'Đăng xuất sẽ kết thúc ngay phiên đăng nhập hiện tại.': 'Signing out immediately ends your current session.',
  'Đang hoạt động': 'Active',
  'Yêu cầu xóa dữ liệu': 'Request data deletion',
  'Quản lý thông tin và quyền riêng tư của tài khoản.': 'Manage your account information and privacy.',
  'Xem quy trình': 'View process',
  'Đăng xuất': 'Sign out',
  'Kết thúc phiên và quay về trang đăng nhập.': 'End your session and return to the sign-in page.',
  'Quản lý tài chính chủ động, không chỉ ghi chép thu chi.': 'Take control of your finances, beyond simple expense tracking.',
  'Về trang giới thiệu →': 'About WealthFlow →',
  'VOZ · Ứng dụng quản lý tài chính': 'VOZ · Personal finance management',
  'Hiểu về WealthFlow': 'About WealthFlow',
  'Tạo tài khoản WealthFlow': 'Create a WealthFlow account',
  'Tìm lại mật khẩu': 'Recover your password',
  'Đặt mật khẩu mới': 'Set a new password',
  'Tạo tài khoản để bắt đầu quản lý tài chính của bạn.': 'Create an account to start managing your finances.',
  'Nhập email đã đăng ký. Nếu tài khoản tồn tại, chúng tôi sẽ gửi mã OTP đặt lại mật khẩu.': 'Enter your registered email. If the account exists, we will send a password reset code.',
  'Chọn mật khẩu mới có ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số.': 'Choose a new password with at least 8 characters, including uppercase, lowercase, and a number.',
  'Nhập lại mật khẩu mới': 'Confirm your new password',
  'Đăng ký tài khoản →': 'Create account →',
  'Gửi mã OTP': 'Send code',
  'Lưu mật khẩu mới': 'Save new password',
  'Mã có hiệu lực 10 phút. Kiểm tra hộp thư': 'Code expires in 10 minutes. Check your inbox',
  ' và cả mục Spam.': ' and spam folder.',
  'Gửi lại sau': 'Resend in',
  'Ít nhất 8 ký tự': 'At least 8 characters',
  'Mật khẩu xác nhận không trùng khớp.': 'Passwords do not match.',
  'Đang tạo tài khoản…': 'Creating account…',
  'Đang gửi yêu cầu…': 'Sending request…',
  'Đang cập nhật mật khẩu…': 'Updating password…',
  'Đang đăng nhập…': 'Signing in…',
  'Không tìm thấy dữ liệu': 'No data found',
  'Thử tải lại': 'Try again',
  'Vui lòng kiểm tra kết nối máy chủ.': 'Please check your server connection.',
  'Chưa tải được khoản vay': 'Could not load loans',
  'Chưa tải được tài sản vàng': 'Could not load gold assets',
  'Người dùng': 'Users',
  'Danh mục mặc định': 'Default categories',
  'Thông báo toàn hệ thống': 'System announcements',
  'Cấu hình & nhật ký': 'Settings & logs',
  'Tổng quan hệ thống': 'System overview',
  'Quản trị hệ thống': 'System administration',
  'Tổng quan người dùng, tham số hệ thống và các tác vụ vận hành.': 'Overview of users, system parameters, and operational tasks.',
  'Quản lý người dùng': 'User management',
  'Cấu hình hệ thống': 'System settings',
  'Thông báo hệ thống': 'System notifications',
  'Nội dung': 'Description',
  'Đang tải…': 'Loading…',
  'Tất cả': 'All',
  'Thêm mới': 'Add new',
  'Lưu': 'Save',
  'Hủy': 'Cancel',
  'Xóa': 'Delete',
  'Cập nhật': 'Update',
  'Trạng thái': 'Status',
  'Ngày cập nhật': 'Updated',
  'Tên': 'Name',
  'Số tiền': 'Amount',
  'Ngày': 'Date',
  'Danh mục': 'Category',
  'Ghi chú': 'Note',
  'Ví': 'Wallet',
  'Loại': 'Type',
  'Hành động': 'Actions',
  'Hoạt động': 'Active',
  'Đã lưu': 'Archived',
  'Đã hủy': 'Cancelled',
  'Chờ xử lý': 'Pending',
  'Thành công': 'Success',
  'Thất bại': 'Failed',
  'Không có dữ liệu': 'No data available',
  'Chưa có giao dịch': 'No transactions yet',
  'Chưa có ví': 'No wallets yet',
  'Chưa có thông báo': 'No notifications',
  'Chưa có dữ liệu': 'No data yet',
  'Vui lòng thử lại sau.': 'Please try again later.',
  'Máy chủ chưa được cấu hình API. Vui lòng chạy script cài đặt XAMPP.': 'The API server is not configured. Please run the XAMPP setup script.',
  'Tìm kiếm...': 'Search...',
  'Tìm kiếm': 'Search',
  'Tạo mới': 'Create',
  'Thêm': 'Add',
  'Đóng cửa sổ': 'Close dialog',
  'Ứng dụng • WealthFlow': 'App • WealthFlow',
  'WealthFlow — ứng dụng quản lý tài chính cá nhân.': 'WealthFlow — personal finance management app.',
  'WealthFlow – theo dõi thu chi, quản lý ví, ngân sách, khoản vay, vàng tích lũy và tài sản ròng trên một nền tảng.': 'WealthFlow — track income, expenses, wallets, budgets, loans, gold, and net worth in one place.',
  'Phát thông báo toàn hệ thống': 'Send system-wide announcement',
  'Gửi thông báo vận hành, bảo trì hoặc chính sách mới đến toàn bộ người dùng.': 'Send operational, maintenance, or policy announcements to all users.',
  'Lịch sử thông báo toàn hệ thống': 'System-wide announcement history',
  'Nhật ký các thông báo phát thanh đã gửi đến trung tâm thông báo của người dùng': 'Log of announcements sent to users’ notification centers',
  'Chỉ Admin được tạo broadcast. Thông báo được phát thanh tức thời tới tất cả người dùng đang hoạt động (ACTIVE) trong hệ thống với độ phức tạp tối ưu O(1).': 'Only admins can create announcements. Messages are delivered immediately to all active users with O(1) complexity.',
  'Khoản vay & nợ vi mô': 'Microloans & debt',
  'Theo dõi đi vay, cho vay, dư gốc, lãi/phí và lịch thanh toán.': 'Track borrowing, lending, principal balances, interest, fees, and payment schedules.',
  'Thêm khoản vay': 'Add loan',
  'Thêm khoản vay đầu tiên': 'Add your first loan',
  'Tổng dư nợ đi vay': 'Total borrowed principal',
  'Tổng phải thu cho vay': 'Total receivable',
  'Khoản đang hoạt động': 'Active loans',
  'Nghĩa vụ gốc còn phải trả': 'Outstanding principal to repay',
  'Tiền gốc còn được nhận lại': 'Principal still receivable',
  'Đi vay và cho vay chưa tất toán': 'Open borrowing and lending positions',
  'Danh sách khoản vay': 'Loan list',
  'Dư gốc, tiến độ và kỳ thanh toán kế tiếp': 'Principal, progress, and next payment date',
  'Đang tải khoản vay…': 'Loading loans…',
  'Đang đồng bộ dư gốc và lịch thanh toán từ máy chủ.': 'Syncing principal balances and payment schedules from the server.',
  'Bạn chưa có khoản vay hoặc khoản cho vay': 'You have no loans yet',
  'Thêm khoản mới để theo dõi dư gốc, lãi/phí và lịch thanh toán.': 'Add a loan to track principal, interest, fees, and payments.',
  'Dựa trên các giao dịch đã ghi sổ': 'Based on posted transactions',
  'Các danh mục có chi tiêu trong tháng': 'Categories with spending this month',
  'Đơn vị báo cáo': 'Reporting currency',
  'Đơn vị dùng trong các biểu đồ': 'Currency used in the charts',
  'Phân bổ theo giá trị hiện tại': 'Allocation by current value',
  '↻ Làm mới dữ liệu': '↻ Refresh data',
  'Chọn điều bạn muốn đạt được và theo dõi từng khoản đã để dành.': 'Choose a goal and track every contribution.',
  'Đang thực hiện': 'In progress',
  '0 mục tiêu': '0 goals',
  'Những kế hoạch đang để dành': 'Goals you are saving for',
  'Muốn đạt': 'Target amount',
  'Tổng số tiền của các mục tiêu': 'Total amount across goals',
  'Đã để dành': 'Saved so far',
  'Tiền đang được dành cho các mục tiêu': 'Money allocated to your goals',
  'Tiến độ chung': 'Overall progress',
  'Mức đã đạt so với kế hoạch': 'Progress toward your plan',
  'Ngân sách chi tiêu': 'Spending budgets',
  'Thiết lập hạn mức theo danh mục tháng, theo dõi chi tiêu ròng và cảnh báo 80% / 100%.': 'Set monthly category limits, track net spending, and get alerts at 80% and 100%.',
  'Tổng ngân sách': 'Total budget',
  '5 danh mục tháng 10': '5 categories in October',
  'Chi tiêu thuộc ngân sách': 'Budgeted spending',
  'Theo danh mục': 'By category',
  'Cảnh báo vàng': 'Warning alerts',
  '1 danh mục': '1 category',
  'Đạt từ 80% hạn mức': 'At 80% of the limit',
  'Vượt ngân sách': 'Over budget',
  'Đạt từ 100% hạn mức': 'At 100% of the limit',
  'Hạn mức theo danh mục': 'Limits by category',
  'Kỳ ngân sách: 10/2026': 'Budget period: 10/2026',
  'Tháng 10/2026': 'October 2026',
  'Ngưỡng cảnh báo': 'Alert thresholds',
  'Từ 80%': 'At 80%',
  'Ngân sách chuyển trạng thái cần chú ý.': 'The budget is marked for attention.',
  'Từ 100%': 'At 100%',
  'Cảnh báo vượt ngưỡng; ứng dụng không chặn giao dịch thật.': 'An over-limit alert is shown; the app does not block real transactions.',
  'Giữ ngân sách chính xác': 'Keep budgets accurate',
  'Ngân sách tính chi tiêu ròng, không tính chuyển ví nội bộ hoặc trả nợ gốc. Mỗi ngưỡng cảnh báo chỉ nên gửi thông báo một lần trong một kỳ ngân sách.': 'Budgets use net spending and exclude internal transfers and principal repayments. Each alert threshold should notify only once per budget period.',
  'Quản lý tiền mặt, tài khoản ngân hàng, ví điện tử và các sổ tiết kiệm.': 'Manage cash, bank accounts, e-wallets, and savings accounts.',
  'Lọc theo loại ví': 'Filter by wallet type',
  'Hiện ví lưu trữ': 'Show archived wallets',
  'Tổng số dư các ví': 'Total wallet balance',
  'Đối chiếu số dư ví': 'Reconcile wallet balances',
  'Chưa bao gồm tài sản vàng': 'Does not include gold assets',
  'Tổng giá trị quy đổi sang VND': 'Total value converted to VND',
  'Đã quy đổi các ví ngoại tệ theo tỷ giá mới nhất.': 'Foreign currency wallets use the latest exchange rates.',
  'Ví đang sử dụng': 'Active wallets',
  'Ví đã lưu trữ': 'Archived wallets',
  'Quy đổi tiền tệ': 'Currency conversion',
  'Tỷ giá tham khảo': 'Reference exchange rates',
  'VND (tiền cơ sở)': 'VND (base currency)',
  'USD → VND': 'USD → VND',
  'EUR → VND': 'EUR → VND',
  'Chưa có tỷ giá': 'No exchange rate available',
  'Cập nhật tỷ giá': 'Update exchange rates',
  'Ghi nhận tỷ giá': 'Rate source',
  'Chưa đồng bộ Vietcombank': 'Not synced with Vietcombank',
  'Tài sản vàng & tích lũy': 'Gold assets & savings',
  'Theo dõi vàng tích lũy theo chỉ và định giá thủ công từ dữ liệu bạn xác nhận.': 'Track gold holdings by tael and manually value them using data you confirm.',
  'Giá trị tài sản vàng': 'Gold asset value',
  'Số loại vàng': 'Gold types',
  'Các loại đang sở hữu': 'Types owned',
  'Tổng khối lượng': 'Total quantity',
  'Đơn vị chỉ vàng': 'Unit: tael',
  'Ngày định giá': 'Valuation date',
  'Theo lần định giá gần nhất': 'Based on the latest valuation',
  'Mua vàng từ ví sẽ chuyển giá trị từ tiền sang vàng bằng bút toán kép, không tạo thu nhập và không làm tài sản ròng tăng giả. Tài sản có sẵn được ghi nhận như số dư mở đầu.': 'Buying gold from a wallet transfers value from cash to gold using double-entry bookkeeping. It does not create income or artificially increase net worth. Existing assets are recorded as opening balances.',
  'Tổng người dùng': 'Total users',
  'Thông tin hệ thống': 'System information',
  'Tài khoản Active': 'Active accounts',
  'Không bao gồm tài khoản khóa': 'Excludes locked accounts',
  'Đăng ký mới tháng': 'New registrations this month',
  'Tài khoản Locked': 'Locked accounts',
  'Người dùng chủ động bật': 'Users who opted in',
  'Cần xử lý theo quy trình': 'Requires follow-up',
  'Hoạt động tài khoản': 'Account activity',
  'Thống kê người dùng theo tháng': 'Monthly user statistics',
  'Phân bố tiền cơ sở': 'Base currency distribution',
  'Thống kê tổng hợp, không có số dư': 'Aggregated statistics; no balances',
  'Bảo mật dữ liệu:': 'Data security:',
  'trang Admin không được cung cấp số dư, tài sản, khoản nợ hoặc lịch sử giao dịch tài chính của bất kỳ người dùng nào. Dữ liệu quản trị phải được tổng hợp và ẩn danh theo quyền được cấp.': 'The admin area does not expose user balances, assets, debts, or transaction history. Admin data must be aggregated and anonymized according to access permissions.',
  ' trang Admin không được cung cấp số dư, tài sản, khoản nợ hoặc lịch sử giao dịch tài chính của bất kỳ người dùng nào. Dữ liệu quản trị phải được tổng hợp và ẩn danh theo quyền được cấp.': ' the admin area does not expose user balances, assets, debts, or transaction history. Admin data must be aggregated and anonymized according to access permissions.',
  'Theo dõi danh sách tài khoản, trạng thái hoạt động và thực hiện khóa/mở khóa có kiểm toán.': 'Review accounts and their status, and lock or unlock accounts with an audit trail.',
  'Theo dõi mọi khoản tiền vào/ra, chuyển ví và kiểm soát tính toàn vẹn của bút toán.': 'Track income, expenses, transfers, and transaction integrity.',
  'Danh sách người dùng': 'User list',
  'Theo dõi trạng thái, tìm kiếm và khóa/mở khóa khi có căn cứ': 'Review status, search, and lock or unlock accounts when justified',
  'Ngày tạo': 'Created date',
  'Mọi quyết định khóa tài khoản cần có lý do và được lưu vào nhật ký quản trị. Không thể khóa tài khoản quản trị duy nhất.': 'Every account lock must have a reason and be recorded in the admin log. The only administrator account cannot be locked.',
  'Tham số hệ thống': 'System parameters',
  'Cấu hình ngưỡng ngân sách, tỷ lệ cảnh báo, thời hạn token và nhật ký kiểm toán quản trị.': 'Configure budget thresholds, alert ratios, token lifetime, and admin audit logs.',
  'Tham số vận hành': 'Operational parameters',
  'Quy chuẩn vận hành áp dụng toàn hệ thống': 'System-wide operating standards',
  'Ngưỡng cảnh báo chi tiêu ngân sách (Yellow Alert)': 'Budget spending alert threshold (yellow alert)',
  'Thời gian sống Token xác thực (JWT TTL)': 'Authentication token lifetime (JWT TTL)',
  '60 phút': '60 minutes',
  'Giới hạn số dòng đối soát xuất CSV': 'CSV reconciliation export row limit',
  '5.000 dòng': '5,000 rows',
  'Nhắc hạn khoản vay trước hạn': 'Loan due date reminder',
  'Trước hạn 3 ngày': '3 days before due date',
  'Admin Audit Log': 'Admin audit log',
  'Lịch sử thao tác quản trị được kiểm toán tự động': 'Admin actions are automatically audited',
  'Thời gian': 'Time',
  'Quản trị viên': 'Administrator',
  'Chi tiết thao tác': 'Action details',
  'Đang tải nhật ký kiểm toán…': 'Loading audit log…',
  'Tổng phải thu': 'Total receivable',
  'Ví khớp sổ': 'Reconciled wallets',
  'Ví đang theo dõi': 'Tracked wallets',
  'Thử lại': 'Retry',
  'Báo cáo chỉ hiển thị số liệu đã tải thành công từ API của tài khoản hiện tại.': 'Reports show only data successfully loaded from the current account API.',
  'Bao gồm ví USD': 'Include USD wallets',
  'Bộ danh mục chuẩn khởi tạo mặc định cho tài khoản người dùng mới.': 'Standard categories used as defaults for new accounts.',
  'Bộ danh mục mặc định': 'Default category set',
  'Các khoản định kỳ': 'Recurring items',
  'Cảnh báo ngân sách, nhắc nợ và broadcast từ hệ thống': 'System budget alerts, debt reminders, and announcements',
  'Cấu hình thông báo': 'Notification settings',
  'Cây danh mục phân loại chi tiêu, nguồn thu và phục vụ kiểm soát hạn mức ngân sách.': 'Categories organize expenses and income and help manage budget limits.',
  'Chế độ': 'Mode',
  'Chế độ mặc định': 'Default mode',
  'Chênh lệch': 'Difference',
  'Chỉnh sửa / lưu trữ': 'Edit / archive',
  'Chưa chạy phép đối soát:': 'Reconciliation has not been run:',
  'Có bảo vệ công thức': 'Formula-injection protection enabled',
  'CSV UTF-8 BOM': 'CSV with UTF-8 BOM',
  'Đã loại trừ bản nháp': 'Drafts excluded',
  'Đang theo dõi': 'Tracking',
  'Danh mục cá nhân': 'Personal categories',
  'Danh mục cá nhân có thể đổi tên, lưu trữ; danh mục mặc định do Admin quản lý riêng, không xem được dữ liệu tài chính người dùng.': 'Personal categories can be renamed or archived. Admin-managed defaults are separate and do not expose users’ financial data.',
  'Danh mục hệ thống': 'System categories',
  'Danh mục mặc định chỉ dùng làm mẫu khi tạo tài khoản mới. Không được tự ý làm thay đổi các danh mục hoặc giao dịch cá nhân đã tồn tại.': 'Default categories are templates for new accounts only. Existing personal categories and transactions are not changed.',
  'Dùng để phân loại, lọc giao dịch và lập ngân sách': 'Used to categorize and filter transactions and create budgets',
  'Giao dịch đã ghi nhận': 'Posted transactions',
  'Giao diện SPA sẽ thay vùng này bằng kết quả xác thực từ': 'The app will replace this area with verified data from',
  'Hỗ trợ nhắc tạo Draft / tự động ghi sổ (sẽ xử lý bằng PHP scheduler)': 'Supports draft reminders and automatic posting (handled by the PHP scheduler)',
  'Hộp thư thông báo': 'Notification inbox',
  'khi triển khai, PHP phải tính lại số dư từ ledger entries của từng ví, so sánh với số dư cache và phát hiện sai khác. Chỉ sử dụng kết quả đối soát do máy chủ xác nhận.': 'At runtime, PHP recalculates each wallet balance from ledger entries, compares it with the cached balance, and flags discrepancies. Only server-confirmed reconciliation results are used.',
  'Kiểm tra đối soát': 'Run reconciliation',
  'Lịch đang hoạt động': 'Active schedules',
  'Lịch định kỳ chạy theo ngày đã thiết lập; khi tháng không đủ ngày, hệ thống áp dụng ngày cuối tháng. Mỗi kỳ chỉ được ghi sổ một lần.': 'Recurring schedules run on the configured day. If a month is shorter, the last day is used. Each period is posted only once.',
  'Đối soát & xuất dữ liệu': 'Reconciliation & data export',
  'Dữ liệu định giá do bạn xác nhận': 'Valuation data confirmed by you',
  'Không dùng số liệu mẫu để thay thế khi máy chủ hoặc MySQL chưa sẵn sàng.': 'Sample data is never used as a fallback when the server or MySQL is unavailable.',
  'Khoản định kỳ': 'Recurring item',
  'Sắp đến hạn': 'Due soon',
  'Sẽ được khởi tạo cho người dùng mới': 'Created for new users',
  'Số dư ghi nhận': 'Recorded balance',
  'Số dư từ sổ cái': 'Ledger balance',
  'So khớp số dư ví với tổng đại số Nợ/Có sổ cái kép và xuất báo cáo CSV chống Formula Injection.': 'Reconcile wallet balances with double-entry ledger totals and export CSV reports protected against formula injection.',
  'So sánh số dư hiện tại với lịch sử bút toán': 'Compare current balances with ledger history',
  'Soạn thông báo': 'Compose announcement',
  'Tải Xuất CSV': 'Download CSV export',
  'Tạo bản nháp': 'Create draft',
  'Tạo broadcast': 'Create announcement',
  'Tạo danh mục': 'Create category',
  'Tạo lịch định kỳ': 'Create recurring schedule',
  'Tạo ngân sách': 'Create budget',
  'Tạo ví mới': 'Create wallet',
  'Điều chỉnh tham số': 'Adjust parameters',
  'Thêm danh mục mẫu': 'Add default category',
  'Thêm hoặc lấy tiền khỏi mục tiêu trong phần Giao dịch. Tiền vẫn thuộc số dư ví nên tổng tài sản không thay đổi.': 'Add or withdraw money from a goal in Transactions. The money remains in your wallet balance, so total assets do not change.',
  'Thêm mục tiêu': 'Add goal',
  'Thêm tài sản vàng': 'Add gold asset',
  'EUR · Euro': 'EUR · Euro',
  'USD · Đô la Mỹ': 'USD · US dollar',
  'VND · Việt Nam đồng': 'VND · Vietnamese dong',
  'Thiết lập đăng ký dịch vụ, tiền nhà, bảo hiểm lặp lại hàng tháng kèm quy tắc neo ngày.': 'Set up monthly subscriptions, rent, and insurance with consistent date rules.',
  'Thông báo & cảnh báo': 'Notifications & alerts',
  'Ngưỡng ngân sách và thời hạn khoản vay được dùng để gửi nhắc nhở phù hợp.': 'Budget thresholds and loan due dates are used to send relevant reminders.',
  'Tổng dư nợ đi vay': 'Total borrowed balance',
  'Trong tháng 10': 'In October',
  'Khác': 'Other',
  'Trạng thái đối chiếu': 'Reconciliation status',
  'Đang tải báo cáo…': 'Loading report…',
  'Tiêu đề thông báo': 'Announcement title',
  'Xem nhật ký Admin': 'View admin log',
  'Trung tâm thông báo tài chính, cảnh báo hạn mức ngân sách và nhắc nợ đến hạn.': 'Financial notifications, budget limit alerts, and upcoming debt reminders.',
  'Tự động ghi sổ': 'Automatic posting',
  'Xuất dữ liệu': 'Export data',
  '🔒 Mọi thao tác thêm/sửa/xóa danh mục mẫu, đổi tham số vận hành hoặc xử lý tài khoản đều được lưu vết kiểm toán bất biến.': '🔒 All changes to default categories, operating parameters, and accounts are recorded in an immutable audit log.',
  '💡 Thay đổi ngưỡng cảnh báo ngân sách sẽ cập nhật tức thời quy tắc phân loại rủi ro (Xanh/Vàng/Đỏ) cho toàn bộ người dùng khi ghi nhận giao dịch.': '💡 Changing budget alert thresholds immediately updates risk classification (green/yellow/red) for all users when transactions are recorded.',
  'Ứng dụng không chặn giao dịch thật.': 'The app does not block real transactions.',
  'Chuyển tiền': 'Transfer',
  'Vay và cho vay': 'Borrowing and lending',
  'Số dư': 'Balance',
  'Chưa đọc': 'Unread',
  'Đã đọc': 'Read',
  'Mở khóa': 'Unlock',
  'Khóa': 'Lock',
  'Xác nhận': 'Confirm',
  'Thêm giao dịch': 'Add transaction',
  'Sửa': 'Edit',
  'Lưu thay đổi': 'Save changes',
  'Không có khoản nào': 'No items',
  'Chưa có mục tiêu': 'No goals yet',
  'Chưa có ngân sách': 'No budgets yet',
  'Chưa có lịch định kỳ': 'No recurring schedules',
  'Chưa có khoản vay': 'No loans yet'
  ,'Dashboard chi tiêu': 'Expense dashboard'
  ,'Tổng chi tiêu tháng': 'Monthly expenses'
  ,'Số danh mục phát sinh': 'Active expense categories'
  ,'Chỉ giao dịch chi phí đã ghi sổ': 'Posted expense transactions only'
  ,'Tiền cơ sở': 'Base currency'
  ,'Mọi số liệu đã được backend quy đổi': 'All figures are converted by the backend'
  ,'Nguồn dữ liệu': 'Data source'
  ,'Không dùng dữ liệu mẫu hoặc localStorage': 'No sample data or localStorage'
  ,'Chi tiêu theo danh mục': 'Expenses by category'
  ,'Thu nhập và chi tiêu': 'Income and expenses'
  ,'Thu nhập': 'Income'
  ,'Biểu đồ cột · 6 tháng gần nhất': 'Bar chart · last 6 months'
  ,'Cơ cấu chi tiêu theo danh mục': 'Expense breakdown by category'
  ,'Tài sản ròng': 'Net worth'
  ,'Tổng tài sản': 'Total assets'
  ,'Tổng nợ phải trả': 'Total liabilities'
  ,'Đang tích lũy': 'Currently saved'
  ,'Chi phí tháng': 'Monthly expenses'
  ,'Dòng tiền thuần': 'Net cash flow'
  ,'Tỷ lệ tiết kiệm': 'Savings rate'
  ,'Tổng tài sản − Tổng nợ phải trả': 'Total assets − total liabilities'
  ,'Ví + vàng + khoản cho vay, không tính tiền mục tiêu lần hai': 'Wallets + gold + loans receivable; goals are not counted twice'
  ,'Ví tín dụng + dư nợ gốc đi vay': 'Credit wallets + outstanding loan principal'
  ,'Chỉ giao dịch thu nhập đã ghi sổ': 'Posted income transactions only'
  ,'Chưa có thu nhập để tính': 'No income to calculate'
  ,'Thu nhập − Chi phí': 'Income − expenses'
  ,'Cơ cấu tài sản': 'Asset breakdown'
  ,'Mục tiêu đang thực hiện': 'Active goals'
  ,'Tiền phân bổ vẫn nằm trong ví, không cộng lại vào tài sản': 'Allocated money remains in wallets and is not counted again as an asset'
  ,'Giao dịch gần đây': 'Recent transactions'
  ,'Chưa có tài sản': 'No assets yet'
  ,'Các nguồn tài sản hợp lệ của tài khoản hiện có giá trị bằng 0.': 'All eligible asset sources in this account currently have a value of zero.'
  ,'Chưa có mục tiêu đang thực hiện': 'No active goals'
  ,'mục tiêu đang thực hiện': 'active goals'
  ,'Tiền mặt': 'Cash'
  ,'Ngân hàng': 'Bank accounts'
  ,'Ví điện tử': 'E-wallets'
  ,'Tiết kiệm': 'Savings'
  ,'Vàng': 'Gold'
  ,'Khoản cho vay': 'Loans receivable'
  ,'Thông báo và trải nghiệm': 'Notifications & preferences'
  ,'Chế độ tối': 'Dark mode'
  ,'Lưu tùy chọn trên trình duyệt này và tự áp dụng cho các lần truy cập sau.': 'This preference is saved in this browser and applied to future visits.'
  ,'Vùng thao tác nguy hiểm': 'Danger zone'
  ,'Các thao tác này ảnh hưởng trực tiếp đến dữ liệu và trạng thái tài khoản.': 'These actions directly affect your data and account status.'
  ,'Tải toàn bộ dữ liệu': 'Download all data'
  ,'Tải hồ sơ và dữ liệu tài chính thuộc tài khoản dưới dạng JSON. Thông tin xác thực và token không được đưa vào tệp.': 'Download your profile and account financial data as JSON. Credentials and tokens are excluded.'
  ,'Tải JSON': 'Download JSON'
  ,'Đóng tài khoản': 'Close account'
  ,'Tài khoản sẽ bị khóa và đăng xuất trên mọi thiết bị. Dữ liệu tài chính được giữ lại phục vụ kiểm toán; thao tác này không thể tự hoàn tác.': 'Your account will be locked and signed out on all devices. Financial data will be retained for auditing; this action cannot be undone.'
  ,'Mật khẩu mới cần ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số; tối đa 72 byte. Các phiên cũ trên mọi thiết bị sẽ được đăng xuất.': 'Your new password must be at least 8 characters and include uppercase and lowercase letters and a number; maximum 72 bytes. Existing sessions on all devices will be signed out.'
  ,'Mật khẩu hiện tại': 'Current password'
  ,'Mật khẩu mới': 'New password'
  ,'Đang đổi mật khẩu…': 'Changing password…'
  ,'Đang xác nhận và đóng tài khoản…': 'Confirming and closing account…'
  ,'Tài khoản sẽ bị khóa và đăng xuất khỏi mọi thiết bị. Hồ sơ cùng dữ liệu tài chính được giữ lại phục vụ kiểm toán; bạn không thể tự đăng nhập lại sau khi đóng.': 'Your account will be locked and signed out on all devices. Your profile and financial data will be retained for auditing; you will not be able to sign in again after closing the account.'
  ,'Nhập chính xác DONG TAI KHOAN': 'Type DONG TAI KHOAN exactly'
  ,'BẢO MẬT TÀI KHOẢN': 'ACCOUNT SECURITY'
  ,'VÙNG NGUY HIỂM': 'DANGER ZONE'
  ,'Cập nhật hồ sơ': 'Update profile'
  ,'Hồ sơ người dùng': 'User profile'
  ,'Tên hiển thị': 'Display name'
  ,'Bảo mật tài khoản': 'Account security'
  ,'Đổi mật khẩu sẽ đăng xuất các phiên cũ để bảo vệ tài khoản.': 'Changing your password will sign out older sessions to protect your account.'
  ,'Tiền cơ sở của tài khoản': 'Account base currency'
  ,'Cấu hình định dạng tiền': 'Configure currency format'
  ,'Thông tin cá nhân': 'Personal information'
  ,'Không có ví phù hợp': 'No matching wallets'
  ,'Hãy đổi bộ lọc hoặc chọn “Tạo ví mới”.': 'Change the filters or select “Create wallet”.'
  ,'Đang tải ví từ máy chủ…': 'Loading wallets from the server…'
  ,'Ví này chưa có lịch sử.': 'This wallet has no history yet.'
  ,'Đã tạo ví': 'Wallet created'
  ,'Không có mô tả': 'No description'
  ,'Đổi tên ví': 'Rename wallet'
  ,'Chi tiết ví': 'Wallet details'
  ,'Đổi tên ví hoặc tài khoản': 'Rename wallet or account'
  ,'Cập nhật tên hiển thị của ví hoặc tài khoản': 'Update the display name of this wallet or account'
  ,'Thêm hoặc bớt tiền': 'Adjust balance'
  ,'Ghi nhận điều chỉnh bằng bút toán tài chính': 'Record the adjustment as a financial entry'
  ,'Lưu trữ ví': 'Archive wallet'
  ,'Chỉ áp dụng khi số dư, tiền phân bổ và lịch định kỳ đều hợp lệ': 'Available only when the balance, allocated funds, and recurring schedules meet the requirements'
  ,'Lịch sử': 'History'
  ,'Tối đa 100 mục gần nhất': 'Up to the 100 most recent entries'
  ,'Ví không còn hoạt động. Vui lòng tải lại trang.': 'This wallet is no longer active. Please reload the page.'
  ,'Không tìm thấy ví. Vui lòng tải lại trang.': 'Wallet not found. Please reload the page.'
  ,'Phải lưu trữ ví trước khi xóa vĩnh viễn.': 'Archive the wallet before deleting it permanently.'
  ,'Xóa vĩnh viễn ví': 'Delete wallet permanently'
  ,'Số nguyên hoặc phân cách hàng nghìn hợp lệ.': 'Enter a whole number, optionally using valid thousands separators.'
  ,'Hệ thống tự thêm dấu chấm hàng nghìn; dùng dấu phẩy cho tối đa 2 số thập phân.': 'The system adds thousands separators automatically; use a comma for up to 2 decimal places.'
  ,'Ví dụ: Bổ sung tiền mặt đầu tháng': 'Example: Add cash at the start of the month'
  ,'Xác nhận lưu trữ ví': 'Confirm wallet archive'
  ,'Chỉ lưu trữ được ví có số dư và số tiền phân bổ bằng 0, đồng thời không có lịch định kỳ đang hoạt động.': 'A wallet can only be archived when its balance and allocated amount are zero and it has no active recurring schedules.'
  ,'Đang ghi dữ liệu…': 'Saving…'
  ,'Đã lưu thay đổi trên máy chủ.': 'Changes saved to the server.'
  ,'Đã tạo ví và ghi nhận số dư đầu kỳ.': 'Wallet created and opening balance recorded.'
  ,'Đã cập nhật tên ví.': 'Wallet name updated.'
  ,'Đã điều chỉnh số dư và ghi sổ tài chính.': 'Balance adjusted and recorded in the ledger.'
  ,'Đã lưu trữ ví.': 'Wallet archived.'
  ,'Đã xóa vĩnh viễn ví chưa có lịch sử sử dụng.': 'Wallet with no usage history permanently deleted.'
  ,'Bạn muốn để dành cho điều gì?': 'What are you saving for?'
  ,'Bạn có muốn dừng': 'Are you sure you want to stop '
  ,'? Tiền đang để dành sẽ được gỡ khỏi mục tiêu và dùng lại trong đúng các ví đã chuyển vào. Lịch sử vẫn được giữ.': '? The saved amount will be removed from this goal and returned to the wallets it came from. The history will be kept.'
  ,'Không còn sử dụng': 'No longer in use'
  ,'Chưa có tỷ giá quy đổi sang VND': 'No exchange rate available for conversion to VND'
  ,'* Chưa cộng ví ngoại tệ đang thiếu tỷ giá.': '* Foreign currency wallets without an exchange rate are not included.'
  ,'Lọc theo loại ví · Tất cả': 'Filter by wallet type · All'
  ,'Lọc theo loại giao dịch · Tất cả': 'Filter by transaction type · All'
  ,'Tìm tên, danh mục hoặc ví': 'Search by name, category, or wallet'
  ,'Tài khoản mới bắt đầu trống. Hãy thêm dữ liệu đầu tiên để xem thống kê.': 'Your account is empty to start with. Add your first item to see your stats.'
  ,'; không sử dụng số liệu minh họa.': '; sample figures are not used.'
  ,'Bạn cần có ví VND và một mục tiêu đang hoạt động.': 'You need a VND wallet and an active goal.'
  ,'Bạn cần có ít nhất hai ví đang sử dụng để chuyển tiền.': 'You need at least two active wallets to make a transfer.'
  ,'Bạn cần tạo danh mục tương ứng trước khi ghi giao dịch.': 'Create the relevant category before recording a transaction.'
  ,'Bạn đã đọc hết thông báo': 'You have read all notifications.'
  ,'Chi tiêu ròng trong kỳ': 'Net spending for this period'
  ,'Chi tiết giao dịch': 'Transaction details'
  ,'Chu kỳ': 'Frequency'
  ,'Chuyển vào mục tiêu': 'Contribute to goal'
  ,'Chuyển vào mục tiêu tiết kiệm': 'Contribute to savings goal'
  ,'Chưa có API thật để ghi dữ liệu.': 'No production API is available to save data yet.'
  ,'Chưa có API thực cho màn hình này. Không hiển thị dữ liệu mẫu.': 'No production API is available for this screen. Sample data is not shown.'
  ,'Chưa có dữ liệu đối soát thực': 'No real reconciliation data is available'
  ,'Chưa thể tải dữ liệu.': 'Could not load data.'
  ,'Chỉ hiển thị kết quả sau khi backend cung cấp endpoint và đã kiểm chứng số liệu.': 'Results will appear only after the backend provides an endpoint and the data has been verified.'
  ,'Chỉ quản trị viên mới truy cập được mục này.': 'Only administrators can access this section.'
  ,'Chức năng ghi chưa được xác nhận an toàn với phiên bản backend này': 'Write operation is not verified as safe with this backend version'
  ,'Chức năng đang được tích hợp': 'This feature is being integrated'
  ,'Các API quản trị chưa được xác minh ở bản nguồn này; không hiển thị dữ liệu giả.': 'Admin APIs have not been verified in this source version; fabricated data is not shown.'
  ,'Còn lại': 'Remaining'
  ,'An toàn · Trong hạn mức (< 80%)': 'Safe · Within budget (< 80%)'
  ,'Cảnh báo Vàng · Sắp chạm hạn mức (≥ 80%)': 'Yellow alert · Approaching limit (≥ 80%)'
  ,'Cảnh báo Đỏ · Đã vượt hạn mức (≥ 100%)': 'Red alert · Budget exceeded (≥ 100%)'
  ,'Cảnh báo ngân sách': 'Budget alert'
  ,'Cảnh báo tự động ở mốc 80% và 100%': 'Automatic alerts at 80% and 100%'
  ,'Cấu hình quản trị': 'Admin configuration'
  ,'Cần kiểm tra các cảnh báo mới': 'New alerts need review'
  ,'Cập nhật hạn mức': 'Update limit'
  ,'Danh mục chi tiêu': 'Expense category'
  ,'Danh mục chi tiêu (nếu có)': 'Expense category (if applicable)'
  ,'Dư gốc': 'Principal balance'
  ,'Dư nợ còn lại': 'Outstanding balance'
  ,'Dữ liệu và quyền riêng tư': 'Data & privacy'
  ,'Ghi chú mở khóa': 'Unlock note'
  ,'Giá trị hiện tại': 'Current value'
  ,'Hãy tạo ít nhất một ví và danh mục phù hợp trước; hoặc kiểm tra kết nối API.': 'Create at least one wallet and a matching category first, or check your API connection.'
  ,'Hạn mức': 'Limit'
  ,'Hạn mức còn lại': 'Remaining limit'
  ,'Hạn mức mới (VND)': 'New limit (VND)'
  ,'Hạn mức ngân sách theo danh mục': 'Budget limits by category'
  ,'Hạn trả': 'Due date'
  ,'Hệ thống': 'System'
  ,'Hồ sơ và tài khoản': 'Profile & account'
  ,'Không có quyền': 'Access denied'
  ,'Không sử dụng dữ liệu mô phỏng để thay thế.': 'Simulated data is not used as a fallback.'
  ,'Không tìm thấy danh mục trong tài khoản.': 'Category not found in this account.'
  ,'Không tìm thấy dữ liệu trong tài khoản này.': 'No data found in this account.'
  ,'Không tìm thấy khoản định kỳ trong tài khoản.': 'Recurring item not found in this account.'
  ,'Không tìm thấy ngân sách trong tài khoản.': 'Budget not found in this account.'
  ,'Không tìm thấy tài khoản người dùng.': 'User account not found.'
  ,'Không tính chuyển ví nội bộ & trả nợ gốc': 'Excludes internal transfers and principal repayments'
  ,'Kết thúc phiên đăng nhập hiện tại.': 'End the current sign-in session.'
  ,'Kỳ ngân sách': 'Budget period'
  ,'Loại danh mục:': 'Category type:'
  ,'Lý do khóa tài khoản (bắt buộc tối thiểu 10 ký tự) *': 'Lock reason (at least 10 characters required) *'
  ,'Lưu vào hệ thống': 'Save to system'
  ,'Mã thông báo không hợp lệ.': 'Invalid notification ID.'
  ,'Mô tả giao dịch': 'Transaction description'
  ,'Mục tiêu cần đạt': 'Goal target'
  ,'Mức độ': 'Severity'
  ,'Ngày lặp lại hằng tháng (1–31)': 'Monthly recurrence day (1–31)'
  ,'Ngày nhận': 'Received date'
  ,'Ngày tiếp theo': 'Next date'
  ,'Ngày đến hạn': 'Due date'
  ,'Ngân sách của danh mục': 'Category budget'
  ,'Ngưỡng 80% (Vàng) và 100% (Đỏ)': 'Thresholds: 80% (yellow) and 100% (red)'
  ,'Phân hệ không hợp lệ.': 'Invalid module.'
  ,'Quá hạn': 'Overdue'
  ,'Quản lý thông báo': 'Manage notifications'
  ,'Số lượng': 'Quantity'
  ,'Sửa hạn mức': 'Edit limit'
  ,'Thao tác chưa có API được xác nhận. Không ghi dữ liệu giả.': 'This action has no verified API. No fabricated data will be saved.'
  ,'Thao tác với mục tiêu': 'Goal actions'
  ,'Thiết lập ngân sách': 'Set up budget'
  ,'Tháng áp dụng': 'Effective month'
  ,'Tiếp tục': 'Continue'
  ,'Tiền tệ': 'Currency'
  ,'Trạng thái khoản định kỳ đã thay đổi. Vui lòng tải lại.': 'The recurring item status has changed. Please reload.'
  ,'Tài khoản đang đăng nhập trên trình duyệt này. Dùng nút đăng xuất để kết thúc phiên.': 'This account is signed in on this browser. Use the sign-out button to end the session.'
  ,'Tên khoản định kỳ': 'Recurring item name'
  ,'Tạm dừng': 'Paused'
  ,'Tạo bản xuất JSON gồm hồ sơ và các dữ liệu tài chính, lịch sử thuộc tài khoản. Mật khẩu, token và thông tin xác thực không được đưa vào tệp.': 'Create a JSON export of your profile, financial data, and account history. Passwords, tokens, and credentials are excluded.'
  ,'Tải các giao dịch từ máy chủ ra tệp CSV.': 'Download transactions from the server as a CSV file.'
  ,'Tổng ngân sách tháng': 'Total monthly budget'
  ,'Tổng thông báo': 'Total notifications'
  ,'Ví gửi và ví nhận phải khác nhau.': 'The source and destination wallets must be different.'
  ,'Ví sử dụng': 'Wallet used'
  ,'Vùng nguy hiểm': 'Danger zone'
  ,'Xem thông báo được đồng bộ từ máy chủ.': 'View notifications synced from the server.'
  ,'Xuất dữ liệu giao dịch': 'Export transaction data'
  ,'Xác nhận khóa & thu hồi phiên': 'Confirm lock & revoke sessions'
  ,'Xác nhận lưu trữ': 'Confirm archive'
  ,'Xác nhận mở khóa': 'Confirm unlock'
  ,'Yêu cầu mật khẩu hiện tại. Thu hồi các phiên cũ.': 'Current password required. Older sessions will be revoked.'
  ,'Lịch sử vẫn được giữ.': 'History will be retained.'
  ,'Đang cập nhật hạn mức…': 'Updating limit…'
  ,'Đang cập nhật trạng thái tài khoản…': 'Updating account status…'
  ,'Đang lưu thay đổi…': 'Saving changes…'
  ,'Đang lưu trữ ngân sách…': 'Archiving budget…'
  ,'Đang lưu vào backend…': 'Saving to the backend…'
  ,'Đang lấy dữ liệu của tài khoản hiện tại từ máy chủ.': 'Loading data for the current account from the server.'
  ,'Đang nắm giữ': 'Currently held'
  ,'Đang tạm dừng': 'Paused'
  ,'Đang tải dữ liệu…': 'Loading data…'
  ,'Điều chỉnh hạn mức ngân sách cho danh mục': 'Adjust the category budget limit'
  ,'Đánh dấu tất cả đã đọc': 'Mark all as read'
  ,'Đã chi': 'Spent'
  ,'Đã cập nhật danh mục.': 'Category updated.'
  ,'Đã cập nhật hạn mức ngân sách.': 'Budget limit updated.'
  ,'Đã kích hoạt lại khoản định kỳ.': 'Recurring item reactivated.'
  ,'Đã lưu thành công trên máy chủ.': 'Saved successfully on the server.'
  ,'Đã lưu trữ ngân sách thành công.': 'Budget archived successfully.'
  ,'Đã tích lũy': 'Saved'
  ,'Đã tạm dừng khoản định kỳ.': 'Recurring item paused.'
  ,'Đã tất toán': 'Paid off'
  ,'Đã đánh dấu thông báo là đã đọc.': 'Notification marked as read.'
  ,'Đã đánh dấu tất cả thông báo là đã đọc.': 'All notifications marked as read.'
  ,'Đích đến': 'Destination'
  ,'Được tính theo các ngưỡng 80% và 100% từ dữ liệu chi tiêu đã ghi sổ.': 'Calculated using the 80% and 100% thresholds from posted expense data.'
  ,'Định giá': 'Valuation'
  ,'Đồng bộ trực tiếp từ máy chủ': 'Synced directly from the server'
  ,'Chỉ lưu trữ ví không còn số dư và không liên kết lịch định kỳ đang hoạt động. Lịch sử của ví được bảo toàn.': 'Only wallets with no balance and no active recurring schedules can be archived. Wallet history is preserved.'
  ,'Các khoản tiền phân bổ không tự tạo tài sản mới và lịch sử phải được giữ để tra soát.': 'Allocated funds do not create new assets, and their history must be retained for reconciliation.'
  ,'Cập nhật định giá vàng': 'Update gold valuation'
  ,'Danh mục hệ thống mặc định': 'Default system category'
  ,'Dành cho người dùng mới': 'For new users'
  ,'Dự kiến đồng bộ qua': 'Expected to sync through'
  ,'Ghi chú xử lý': 'Resolution note'
  ,'Ghi nhận kỳ trả nợ': 'Record loan payment'
  ,'Ghi nhận tài sản vàng': 'Record gold asset'
  ,'Giá trị mỗi chỉ (VND)': 'Value per tael (VND)'
  ,'Giá trị mục tiêu (VND)': 'Goal amount (VND)'
  ,'Giới hạn dung lượng xuất (MB)': 'Export size limit (MB)'
  ,'Gửi thông báo chung tới người dùng': 'Send a general announcement to users'
  ,'Hoàn thành mục tiêu không làm tăng tài sản của người dùng.': 'Completing a goal does not increase the user’s assets.'
  ,'Hạn mức theo danh mục và tháng': 'Limits by category and month'
  ,'Hủy nhưng giữ lịch sử phân bổ': 'Cancel while retaining allocation history'
  ,'Không làm tăng tổng tài sản': 'Does not increase total assets'
  ,'Không ảnh hưởng giao dịch cũ': 'Does not affect existing transactions'
  ,'Lưu ngày định giá': 'Save valuation date'
  ,'Lịch thanh toán': 'Payment schedule'
  ,'Lịch tạm dừng không tạo giao dịch mới cho đến khi được kích hoạt lại.': 'A paused schedule will not create new transactions until it is reactivated.'
  ,'Mở khóa và ghi nhận lịch sử thao tác': 'Unlock and record the action in the audit log'
  ,'Mở ví, ghi nhận số dư đầu kỳ': 'Open a wallet and record its opening balance'
  ,'Ngày đáo hạn': 'Maturity date'
  ,'Nhật ký quản trị phải bảo toàn dấu vết thao tác và không chứa dữ liệu tài chính cá nhân.': 'The admin log must preserve an audit trail and contain no personal financial data.'
  ,'Nhắc bản nháp hoặc tự động ghi sổ': 'Draft reminders or automatic posting'
  ,'Nhắc khoản vay': 'Loan reminders'
  ,'Nhắc tạo bản nháp': 'Remind to create a draft'
  ,'Phân bổ vào mục tiêu': 'Allocate to goal'
  ,'Quy trình yêu cầu xóa': 'Data deletion request process'
  ,'Quyền quản lý dữ liệu cá nhân': 'Personal data management rights'
  ,'Quản lý hạn mức': 'Manage limits'
  ,'Quỹ khẩn cấp': 'Emergency fund'
  ,'Quỹ ngoại tệ': 'Foreign currency fund'
  ,'Soạn thông báo hệ thống': 'Compose system announcement'
  ,'Số tiền gốc': 'Principal amount'
  ,'Số tiền gốc trả': 'Principal repaid'
  ,'Số tiền nguồn': 'Source amount'
  ,'Số tiền phân bổ': 'Allocated amount'
  ,'Số tiền đích nếu khác tiền tệ': 'Destination amount (if currency differs)'
  ,'Thay đổi trạng thái định kỳ': 'Change recurring status'
  ,'Thẻ tín dụng (ví nợ)': 'Credit card (debt wallet)'
  ,'Tiến độ và kế hoạch tích lũy': 'Savings progress and plan'
  ,'Tiết kiệm dài hạn': 'Long-term savings'
  ,'Tên danh mục mới': 'New category name'
  ,'Tên khoản vay': 'Loan name'
  ,'Tùy chỉnh thông tin': 'Customize information'
  ,'Tùy chọn nhắc nhở': 'Reminder preferences'
  ,'Vàng miếng SJC': 'SJC gold bar'
  ,'Vàng nhẫn 9999': '9999 gold ring'
  ,'Ví gửi': 'Source wallet'
  ,'Ví nhận': 'Destination wallet'
  ,'Yêu cầu xóa tài khoản cần xác nhận danh tính và tuân thủ chính sách lưu trữ dữ liệu.': 'Account deletion requests require identity verification and must comply with data-retention policies.'
  ,'Chưa có lần để dành nào.': 'No contributions yet.'
  ,'Chưa tải được mục tiêu': 'Could not load goals'
  ,'Chưa đặt ngày': 'No date set'
  ,'Chỉnh sửa mục tiêu': 'Edit goal'
  ,'Còn thiếu': 'Remaining'
  ,'Dừng mục tiêu': 'Stop goal'
  ,'Giữ mục tiêu': 'Keep goal'
  ,'Hẹn đến': 'Due by'
  ,'Không tìm thấy mục tiêu này.': 'Goal not found.'
  ,'Lấy khỏi mục tiêu': 'Withdraw from goal'
  ,'Muốn hoàn thành trước ngày': 'Target completion date'
  ,'Mức ưu tiên': 'Priority'
  ,'Số tiền muốn đạt': 'Target amount'
  ,'Thao tác mục tiêu không hợp lệ.': 'Invalid goal action.'
  ,'Thoải mái': 'Low'
  ,'Vừa phải': 'Medium'
  ,'Đang để dành': 'Saving'
  ,'Đã dừng': 'Stopped'
  ,'Đã dừng mục tiêu.': 'Goal stopped.'
  ,'Đã tạo mục tiêu mới.': 'Goal created.'
  ,'Đã đạt': 'Completed'
  ,'Hệ thống tự thêm dấu chấm hàng nghìn; dùng dấu phẩy khi nhập phần thập phân.': 'The system adds thousands separators automatically; use a comma for decimal places.'
  ,'Nhập số nguyên, ví dụ 1250000, 1.250.000 hoặc 1,250,000.': 'Enter a whole number, for example 1250000, 1.250.000, or 1,250,000.'
  ,'Số dư hiện tại': 'Current balance'
  ,'Tạo ví': 'Create wallet'
  ,'Tự nhập số tiền…': 'Enter an amount…'
  ,'Đang tải lịch sử…': 'Loading history…'
  ,'Đã lưu trữ': 'Archived'
  ,'Bớt tiền': 'Withdraw money'
  ,'Thêm tiền': 'Add money'
  ,'Ghi nhận': 'Record'
  ,'Áp dụng': 'Apply'
  ,'CẬP NHẬT HẠN MỨC': 'UPDATE BUDGET LIMIT'
  ,'DANH MỤC CÁ NHÂN': 'PERSONAL CATEGORIES'
  ,'KHÓA TÀI KHOẢN & THU HỒI PHIÊN (FR14.03)': 'LOCK ACCOUNT & REVOKE SESSIONS (FR14.03)'
  ,'LƯU TRỮ NGÂN SÁCH': 'ARCHIVE BUDGET'
  ,'MỞ KHÓA TÀI KHOẢN (FR14.04)': 'UNLOCK ACCOUNT (FR14.04)'
  ,'Thêm Giao dịch': 'Add transaction'
  ,'Thấp': 'Low'
  ,'Quyền': 'Permission'
  ,'dữ liệu': 'data'
  ,'giao dịch': 'transactions'
  ,'dữ liệu sáu tháng': 'six months of data'
  ,'mới': 'new'
  ,'thông báo chưa đọc': 'unread notifications'
  ,'sẽ được chuyển sang trạng thái Lưu trữ (Archived). Các giao dịch chi tiêu đã ghi sổ không bị ảnh hưởng.': 'will be archived. Posted expense transactions will not be affected.'
  ,'Khi bị khóa, toàn bộ phiên đăng nhập (Refresh/Access Token) của tài khoản này sẽ bị hủy hiệu lực ngay lập tức và được ghi vào nhật ký kiểm toán.': 'When locked, all sign-in sessions (refresh/access tokens) for this account are immediately revoked and recorded in the audit log.'
  ,'Khôi phục trạng thái ACTIVE để người dùng có thể đăng nhập lại vào hệ thống.': 'Restore the ACTIVE status so the user can sign in again.'
  ,'Tài khoản sẽ bị khóa và đăng xuất khỏi mọi thiết bị. Dữ liệu tài chính được giữ lại để phục vụ kiểm toán; thao tác này không thể tự hoàn tác.': 'The account will be locked and signed out on all devices. Financial data will be retained for auditing; this action cannot be undone.'
  ,'Tài khoản và bảo mật': 'Account & security'
  ,'Lọc theo loại giao dịch': 'Filter by transaction type'
  ,'Không có giao dịch phù hợp': 'No matching transactions'
  ,'Thử thay đổi từ khóa hoặc bộ lọc.': 'Try changing your search terms or filters.'
  ,'Tên giao dịch': 'Transaction name'
  ,'Ví / nguồn tiền': 'Wallet / source'
  ,'Đã ghi sổ': 'Posted'
  ,'Đã xuất danh sách giao dịch hiện hiển thị.': 'The currently displayed transactions were exported.'
  ,'Bản nháp': 'Draft'
  ,'Giá trị': 'Value'
  ,'Không rõ nguồn': 'Unknown source'
  ,'Không xác định': 'Unknown'
  ,'Thẻ tín dụng': 'Credit card'
  ,'Đang sử dụng': 'In use'
  ,'Ẩn ví lưu trữ': 'Hide archived wallets'
  ,'Cảnh báo an ninh dữ liệu:': 'Data security alert:'
  ,'Khớp sổ 100%': '100% reconciled'
  ,'Lệch số dư': 'Balance mismatch'
  ,'Sổ sách toàn vẹn:': 'Ledger integrity:'
  ,'Đang lưu…': 'Saving…'
  ,'Đã cập nhật mục tiêu.': 'Goal updated.'
  ,'Bạn cần một ví tài sản VND đang hoạt động để nhận tiền thanh lý.': 'You need an active VND asset wallet to receive liquidation proceeds.'
  ,'Chưa có lịch sử.': 'No history yet.'
  ,'Chưa kết nối được API tài sản vàng.': 'Could not connect to the gold assets API.'
  ,'Chọn ví để ghi nhận một giao dịch mua thực tế. Nếu đây là vàng đã sở hữu từ trước, để trống ví để ghi nhận số dư mở đầu.': 'Choose a wallet to record an actual gold purchase. If you already owned the gold, leave the wallet blank to record it as an opening balance.'
  ,'Cập nhật định giá': 'Update valuation'
  ,'Giá bán mỗi chỉ (VND)': 'Selling price per tael (VND)'
  ,'Giá mua mỗi chỉ (VND)': 'Purchase price per tael (VND)'
  ,'Giá trị định giá': 'Valuation amount'
  ,'Giá vốn bình quân': 'Average cost basis'
  ,'Không tìm thấy tài sản vàng này.': 'Gold asset not found.'
  ,'Lưu tài sản': 'Save asset'
  ,'Lịch sử biến động': 'Change history'
  ,'Mua/ghi nhận': 'Purchase / record'
  ,'Ngày mua/ghi nhận': 'Purchase / record date'
  ,'Số lượng (chỉ)': 'Quantity (tael)'
  ,'Số lượng hiện tại': 'Current quantity'
  ,'Xác nhận thanh lý': 'Confirm liquidation'
  ,'Đang lưu và đối chiếu số liệu…': 'Saving and reconciling data…'
  ,'Đang sở hữu': 'Currently held'
  ,'Đã cập nhật định giá vàng.': 'Gold valuation updated.'
  ,'Đã ghi nhận tài sản vàng.': 'Gold asset recorded.'
  ,'Đã thanh lý tài sản vàng.': 'Gold asset liquidated.'
  ,'Định giá không làm thay đổi số lượng vàng hoặc số dư ví; đây là giá trị thị trường do bạn xác nhận.': 'Valuation does not change the gold quantity or wallet balance; it is the market value you confirmed.'
  ,'Định giá lại': 'Revalue'
  ,'Bạn cần một ví tài sản VND đang hoạt động để ghi nhận khoản vay.': 'You need an active VND asset wallet to record a loan.'
  ,'Bạn cần một ví tài sản VND đang hoạt động để thanh toán.': 'You need an active VND asset wallet to make a payment.'
  ,'Chưa có lần thanh toán nào.': 'No payments yet.'
  ,'Chưa có lịch thanh toán.': 'No payment schedule.'
  ,'Chưa kết nối được API khoản vay.': 'Could not connect to the loans API.'
  ,'Chọn ví': 'Select wallet'
  ,'Chờ trả': 'Awaiting repayment'
  ,'Dư gốc còn lại': 'Remaining principal'
  ,'Ghi nhận thu': 'Record receipt'
  ,'Ghi nhận trả': 'Record payment'
  ,'Gốc ban đầu': 'Original principal'
  ,'Không tìm thấy khoản vay này.': 'Loan not found.'
  ,'Kỳ hạn': 'Term'
  ,'Kỳ hạn (tháng)': 'Term (months)'
  ,'Kỳ tiếp theo': 'Next installment'
  ,'Lãi suất năm': 'Annual interest rate'
  ,'Lãi suất năm (%)': 'Annual interest rate (%)'
  ,'Lưu khoản vay': 'Save loan'
  ,'Lịch sử thực trả': 'Payment history'
  ,'Một phần': 'Partial'
  ,'Ngày giải ngân': 'Disbursement date'
  ,'Thao tác khoản vay không hợp lệ.': 'Invalid loan action.'
  ,'Thêm khoản vay hoặc cho vay': 'Add a loan or lend money'
  ,'Tiền gốc (VND)': 'Principal (VND)'
  ,'Tiền gốc ban đầu': 'Original principal'
  ,'Tiền gốc làm giảm dư nợ. Lãi/phí được ghi riêng vào thu nhập hoặc chi phí để báo cáo dòng tiền không bị sai.': 'Principal payments reduce the outstanding balance. Interest and fees are recorded separately as income or expenses to keep cash-flow reports accurate.'
  ,'Tiền lãi/phí (VND)': 'Interest / fees (VND)'
  ,'Tên khoản': 'Loan name'
  ,'Tôi đi vay': 'I am borrowing'
  ,'Ví liên kết': 'Linked wallet'
  ,'Xem lịch': 'View schedule'
  ,'Xác nhận thanh toán': 'Confirm payment'
  ,'Đang lưu và đối chiếu bút toán…': 'Saving and reconciling ledger entries…'
  ,'Đi vay sẽ cộng tiền vào ví và ghi tăng nghĩa vụ nợ. Cho vay sẽ trừ tiền khỏi ví và ghi tăng khoản phải thu; cả hai không được tính là thu nhập hoặc chi phí.': 'Borrowing adds money to a wallet and increases liabilities. Lending deducts money from a wallet and increases receivables; neither is counted as income or expenses.'
  ,'Đã ghi nhận khoản vay và cập nhật số dư ví.': 'Loan recorded and wallet balance updated.'
  ,'Đã ghi nhận thanh toán và cập nhật dư gốc.': 'Payment recorded and principal balance updated.'
  ,'Đã thanh toán': 'Paid'
  ,'Đã trả': 'Repaid'
  ,'Đối tác': 'Counterparty'
  ,'Không thể xuất dữ liệu tài khoản.': 'Could not export account data.'
  ,'Lỗi khi chạy đối soát sổ cái.': 'Error while reconciling the ledger.'
  ,'Lỗi khi tải xuất tệp CSV.': 'Error downloading the CSV export.'
  ,'Thông báo tài chính cá nhân chỉ dành cho chủ tài khoản.': 'Personal finance notifications are only available to the account owner.'
  ,'Tìm kiếm giao dịch không khả dụng ở chế độ Admin.': 'Transaction search is not available in admin mode.'
  ,'Tải xuống tệp CSV thành công!': 'CSV file downloaded successfully!'
  ,'Đang chuẩn bị bản xuất dữ liệu từ máy chủ…': 'Preparing the data export from the server…'
  ,'Đang chuẩn bị tệp CSV từ máy chủ...': 'Preparing the CSV file from the server…'
  ,'Đang kiểm tra đối soát với sổ cái kép...': 'Checking reconciliation against the double-entry ledger…'
  ,'Đã chuyển về trang cá nhân.': 'Returned to personal workspace.'
  ,'Đã chuyển đến khu vực quản trị.': 'Switched to the admin area.'
  ,'Đã làm mới dữ liệu từ máy chủ.': 'Data refreshed from the server.'
  ,'Đã tải toàn bộ dữ liệu tài khoản.': 'All account data downloaded.'
  ,'Đã đổi giao diện, nhưng trình duyệt không cho phép lưu tùy chọn.': 'The theme was changed, but the browser does not allow saving this preference.'
  ,'Đối soát thành công: Toàn bộ ví khớp đúng với sổ cái kép!': 'Reconciliation successful: all wallets match the double-entry ledger!'
  ,'bật': 'on'
  ,'tắt': 'off'
  ,'(tối đa 2000 ký tự)': '(up to 2,000 characters)'
  ,'(tối đa 255 ký tự)': '(up to 255 characters)'
  ,'Bạn có chắc chắn muốn xóa danh mục mẫu': 'Are you sure you want to delete the default category'
  ,'CRITICAL (Nghiêm trọng)': 'CRITICAL'
  ,'Chưa có tài khoản người dùng nào hoặc đang tải dữ liệu…': 'No user accounts yet, or data is loading…'
  ,'Cần chú ý': 'Needs attention'
  ,'Cập nhật các tham số vận hành chung áp dụng trên toàn bộ ứng dụng WealthFlow.': 'Update the general operating parameters used throughout WealthFlow.'
  ,'Danh mục này sẽ bị xóa khỏi hệ thống khởi tạo mặc định. Các tài khoản người dùng đã có sẽ không bị ảnh hưởng.': 'This category will be removed from the default setup. Existing user accounts will not be affected.'
  ,'Danh mục này sẽ tự động được khởi tạo cho mọi tài khoản người dùng mới khi đăng ký. Các tài khoản và dữ liệu giao dịch hiện tại không bị ảnh hưởng.': 'This category will be created automatically for every new user account at registration. Existing accounts and transaction data will not be affected.'
  ,'Giới hạn số dòng đối soát xuất CSV *': 'CSV reconciliation export row limit *'
  ,'Giới hạn: 1 - 30 ngày.': 'Allowed range: 1–30 days.'
  ,'Giới hạn: 100 - 50.000 dòng trên mỗi tệp xuất.': 'Allowed range: 100–50,000 rows per export file.'
  ,'Giới hạn: 15 - 1440 phút (24 giờ).': 'Allowed range: 15–1,440 minutes (24 hours).'
  ,'Giới hạn: 50% - 95%. Kích hoạt cảnh báo Vàng khi người dùng chi tiêu đạt mức này.': 'Allowed range: 50%–95%. Triggers a yellow alert when user spending reaches this threshold.'
  ,'Hiện chưa có danh mục mặc định nào trong hệ thống.': 'There are no default categories in the system yet.'
  ,'INFO (Thông tin thường)': 'INFO'
  ,'KHỞI TẠO CHO NGƯỜI DÙNG MỚI': 'INITIALIZE FOR NEW USERS'
  ,'Khóa tài khoản': 'Lock account'
  ,'Không thể tải danh mục hệ thống:': 'Could not load system categories:'
  ,'Khẩn': 'Urgent'
  ,'Khởi tạo mặc định cho người dùng mới khi đăng ký.': 'Set as a default for new users at registration.'
  ,'Kích hoạt': 'Activate'
  ,'Loại danh mục *': 'Category type *'
  ,'Lưu cấu hình': 'Save configuration'
  ,'Lỗi tải cấu hình:': 'Error loading configuration:'
  ,'Lỗi tải lịch sử phát thanh:': 'Error loading announcement history:'
  ,'MAINTENANCE (Bảo trì hệ thống)': 'MAINTENANCE'
  ,'Mức độ ưu tiên *': 'Priority *'
  ,'Ngưỡng cảnh báo ngân sách (%) *': 'Budget alert threshold (%) *'
  ,'Nội dung chi tiết *': 'Detailed message *'
  ,'Nội dung không được vượt quá 2000 ký tự.': 'Message must not exceed 2,000 characters.'
  ,'PHÁT THÔNG BÁO TOÀN HỆ THỐNG': 'SEND SYSTEM-WIDE ANNOUNCEMENT'
  ,'QUẢN TRỊ THAM SỐ VẬN HÀNH': 'OPERATING PARAMETERS ADMIN'
  ,'Số ngày nhắc hạn khoản vay trước hạn *': 'Loan due-date reminder lead time (days) *'
  ,'Thu nhập (INCOME)': 'Income (INCOME)'
  ,'Thêm danh mục': 'Add category'
  ,'Thêm danh mục mẫu hệ thống': 'Add system default category'
  ,'Thông báo này sẽ được phát thanh tức thời tới toàn bộ người dùng đang hoạt động (ACTIVE) trong hệ thống với thời gian $O(1)$.': 'This announcement will be delivered immediately to all active (ACTIVE) users in O(1) time.'
  ,'Thời gian sống Token xác thực (Phút) *': 'Authentication token lifetime (minutes) *'
  ,'Tiêu đề không được vượt quá 255 ký tự.': 'Title must not exceed 255 characters.'
  ,'Tiêu đề thông báo *': 'Announcement title *'
  ,'Trạng thái áp dụng *': 'Application status *'
  ,'Tên danh mục *': 'Category name *'
  ,'Tạm ngưng': 'Suspend'
  ,'Tạm ngưng (Không khởi tạo cho tài khoản mới)': 'Suspended (not initialized for new accounts)'
  ,'Tạo thông báo phát thanh': 'Create announcement'
  ,'URGENT (Khẩn cấp)': 'URGENT'
  ,'Vui lòng nhập tên danh mục.': 'Please enter a category name.'
  ,'Ví dụ: Bảo trì máy chủ định kỳ...': 'Example: Scheduled server maintenance…'
  ,'Ví dụ: Lương thưởng, Du lịch...': 'Example: Salary, travel…'
  ,'WARNING (Cảnh báo chú ý)': 'WARNING'
  ,'XÓA DANH MỤC MẪU': 'DELETE DEFAULT CATEGORY'
  ,'Xác nhận xóa': 'Confirm deletion'
  ,'· Tác giả:': '· Author:'
  ,'ĐIỀU CHỈNH DANH MỤC MẪU': 'EDIT DEFAULT CATEGORY'
  ,'Đang cập nhật…': 'Updating…'
  ,'Đang lưu cấu hình…': 'Saving configuration…'
  ,'Đang lưu danh mục…': 'Saving category…'
  ,'Đang phát thanh thông báo…': 'Sending announcement…'
  ,'Đang tạm ngưng: Không khởi tạo cho người dùng mới.': 'Suspended: not initialized for new users.'
  ,'Đang xóa danh mục…': 'Deleting category…'
  ,'Đang áp dụng (Khởi tạo cho tài khoản mới)': 'Active (initialized for new accounts)'
  ,'Điều chỉnh': 'Edit'
  ,'Điều chỉnh tham số hệ thống': 'Edit system parameters'
  ,'Điều chỉnh thông tin danh mục mẫu. Lưu ý: Không làm ảnh hưởng tới các danh mục hoặc giao dịch cá nhân đã tạo trước đây.': 'Edit default category details. Existing personal categories and transactions will not be affected.'
  ,'Đã cập nhật danh mục mẫu thành công.': 'Default category updated successfully.'
  ,'Đã cập nhật tham số vận hành hệ thống thành công.': 'System operating parameters updated successfully.'
  ,'Đã kích hoạt áp dụng danh mục mẫu.': 'Default category activated.'
  ,'Đã phát thanh': 'Sent'
  ,'Đã phát thông báo toàn hệ thống thành công.': 'System-wide announcement sent successfully.'
  ,'Đã thêm danh mục mẫu thành công.': 'Default category added successfully.'
  ,'Đã tạm ngưng danh mục mẫu.': 'Default category suspended.'
  ,'Đã xóa danh mục mẫu khỏi hệ thống.': 'Default category deleted from the system.'
  ,'Chỉ dành cho quản trị viên': 'Administrators only'
  ,'Chỉ gồm vàng nhẫn 9999 và SJC': 'Only 9999 gold rings and SJC gold'
  ,'Chỉ lưu trữ ví số dư bằng 0': 'Only archive wallets with a zero balance'
  ,'Chỉnh sửa / lưu trữ ngân sách': 'Edit / archive budget'
  ,'Cảnh báo': 'Alert'
  ,'Danh mục thu / chi': 'Income / expense category'
  ,'Di chuyển': 'Transport'
  ,'Du lịch cuối năm': 'Year-end travel'
  ,'Ghi nhận giao dịch': 'Record transaction'
  ,'Giải trí': 'Entertainment'
  ,'Hoàn thành mục tiêu': 'Complete goal'
  ,'Hóa đơn': 'Bills'
  ,'Hạn hoàn thành': 'Completion deadline'
  ,'Hạn mức (VND)': 'Budget limit (VND)'
  ,'Hủy mục tiêu tài chính': 'Cancel financial goal'
  ,'Khoản vay': 'Loan'
  ,'Khoản vay học tập': 'Education loan'
  ,'Khóa tài khoản người dùng': 'Lock user account'
  ,'Khẩn cấp': 'Emergency'
  ,'Khối lượng (chỉ)': 'Quantity (tael)'
  ,'Kỳ hạn gốc, lãi / phí': 'Principal and interest / fee schedule'
  ,'Laptop mới': 'New laptop'
  ,'Loại giao dịch': 'Transaction type'
  ,'Loại vàng': 'Gold type'
  ,'Loại ví': 'Wallet type'
  ,'Lãi suất / phí': 'Interest rate / fees'
  ,'Lý do khóa tài khoản là bắt buộc': 'An account lock reason is required'
  ,'Lương thưởng': 'Salary'
  ,'Lập lịch giao dịch định kỳ': 'Schedule recurring transaction'
  ,'Lịch thanh toán sẽ hiển thị kỳ hạn và phần gốc, lãi/phí phải trả.': 'The payment schedule shows due dates and principal, interest, and fees owed.'
  ,'Mua sắm': 'Shopping'
  ,'Mở khóa tài khoản': 'Unlock account'
  ,'Ngừng theo dõi vàng tích lũy': 'Stop tracking gold holdings'
  ,'Nhà ở': 'Housing'
  ,'Nhẫn tròn trơn 9999': '9999 plain gold ring'
  ,'Quản lý danh mục cá nhân': 'Manage personal categories'
  ,'Số dư đầu kỳ': 'Opening balance'
  ,'Số tiền (VND)': 'Amount (VND)'
  ,'Số tiền VND': 'Amount (VND)'
  ,'Số lượng:': 'Quantity:'
  ,'Ngưỡng cảnh báo (%)': 'Alert threshold (%)'
  ,'Thanh lý / xóa tài sản vàng': 'Liquidate / delete gold asset'
  ,'Thu nhập khác': 'Other income'
  ,'Thêm khoản vay / nợ': 'Add loan / debt'
  ,'Thị giá hiện tại / chỉ': 'Current market price per tael'
  ,'Tiêu đề': 'Title'
  ,'Tiền lãi / phí': 'Interest / fees'
  ,'Tên mục tiêu': 'Goal name'
  ,'Tạm dừng / kích hoạt lịch': 'Pause / activate schedule'
  ,'Tạo danh mục cá nhân': 'Create personal category'
  ,'Tạo giao dịch Thu / Chi / Bản nháp': 'Create income / expense / draft transaction'
  ,'Tạo mục tiêu tài chính': 'Create financial goal'
  ,'Tạo ví / tài khoản': 'Create wallet / account'
  ,'Tắt': 'Off'
  ,'Từ ví': 'From wallet'
  ,'Tỷ giá chỉ được dùng cho quy đổi khi đã xác định được nguồn và thời điểm cập nhật đáng tin cậy.': 'Exchange rates are used for conversion only when their source and update time are verified.'
  ,'Việc thanh lý vàng cần ghi nhận cả biến động tài sản và dòng tiền.': 'Gold liquidation must record both the asset change and the cash flow.'
  ,'Ví nguồn / ví nhận': 'Source / destination wallet'
  ,'Xóa chỉ ngừng phát sinh kỳ tiếp theo; các giao dịch đã ghi nhận vẫn phải giữ nguyên để phục vụ kiểm toán.': 'Deleting a schedule only stops future occurrences; posted transactions must be retained for auditing.'
  ,'Xóa lịch và giữ dấu vết kỳ cũ': 'Delete schedule while retaining prior-period records'
  ,'Xóa lịch định kỳ': 'Delete recurring schedule'
  ,'Ăn uống': 'Food & dining'
  ,'Đi vay': 'Borrow'
  ,'Điều chỉnh danh mục mặc định': 'Edit default category'
  ,'Đánh dấu đã hoàn thành': 'Mark as complete'
  ,'Đến ví': 'To wallet'
  ,'Từ ví không thể trùng với ví nhận.': 'The source wallet cannot be the same as the destination wallet.'
  ,'Lưu trữ không được phép khi số dư khác 0.': 'Archiving is not allowed when the balance is not zero.'
  ,'Giải ngân khoản vay': 'Loan disbursement'
  ,'Hình thức': 'Type'
  ,'Mô tả': 'Description'
  ,'Ngày giao dịch': 'Transaction date'
  ,'Thanh toán khoản vay': 'Loan payment'
  ,'Lưu trữ': 'Archive'
  ,'Ví chuyển': 'Transfer wallet'
  ,'Tiếng Việt (vi-VN)': 'Vietnamese (vi-VN)'
  ,'Loại ví *': 'Wallet type *'
  ,'Số dư đầu kỳ *': 'Opening balance *'
  ,'Đơn vị tiền tệ *': 'Currency *'
  ,'Xóa vĩnh viễn': 'Delete permanently'
  ,'sẽ bị xóa vĩnh viễn nếu chưa từng được sử dụng. Nếu đã có giao dịch, lịch định kỳ, khoản vay, vàng hoặc mục tiêu liên quan, hệ thống sẽ giữ ví lưu trữ để bảo toàn lịch sử.': 'will be permanently deleted if it has never been used. If it has related transactions, recurring schedules, loans, gold, or goals, it will be kept as an archived wallet to preserve history.'
  ,'Bật': 'On'
  ,'Bắt buộc tách nợ gốc và lãi / phí': 'Principal and interest / fees must be recorded separately'
  ,'Chuyển giữa các ví': 'Transfer between wallets'
  ,'Chuyển nội bộ không tính thu / chi': 'Internal transfers are not counted as income or expenses'
  ,'Quản lý & lưu trữ ví': 'Manage & archive wallets'
  ,'· Cần chú ý': '· Needs attention'
  ,'· Đã vượt mức': '· Over limit'
  ,'Tổng giá vốn': 'Total cost basis'
  ,'Ví nhận tiền': 'Receiving wallet'
  ,'Thao tác tài sản vàng không hợp lệ.': 'Invalid gold asset action.'
  ,'Toàn bộ': 'All'
  ,'chỉ': 'tael'
  ,'/ chỉ ·': '/ tael ·'
  ,'chỉ sẽ được bán. Tiền thu về được cộng vào ví và chênh lệch với giá vốn được ghi nhận riêng.': 'tael will be sold. The proceeds will be added to the wallet, and the difference from the cost basis will be recorded separately.'
  ,'Chức năng lưu đang được phát triển. Dữ liệu nhập sẽ không được ghi nhận.': 'The save feature is under development. Entered data will not be recorded.'
  ,'Chức năng đảo giao dịch đang được phát triển. Giao dịch gốc không bị thay đổi.': 'Transaction reversal is under development. The original transaction will not be changed.'
  ,'Tính năng lưu chưa khả dụng. Không có thay đổi nào được thực hiện.': 'Saving is not available yet. No changes were made.'
  ,'Tính năng này đang được phát triển.': 'This feature is under development.'
  ,'CẢNH BÁO HỆ THỐNG NGHIÊM TRỌNG': 'CRITICAL SYSTEM ALERT'
  ,'THÔNG BÁO KHẨN CẤP': 'URGENT ANNOUNCEMENT'
  ,'triệu': 'million'
}));

const textOriginals = new WeakMap();
const attributeOriginals = new WeakMap();
let language = 'vi';
let titleOriginal = document.title;
let titleRendered = document.title;

function normalize(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function translate(value) {
  const normalized = normalize(value);
  if (translations.has(normalized)) return translations.get(normalized);
  const resendMatch = normalized.match(/^Gửi lại sau (\d+)s$/);
  if (resendMatch) return `Resend in ${resendMatch[1]}s`;
  const monthMatch = normalized.match(/^Tháng (\d{4}-\d{2})$/);
  if (monthMatch) return `Month ${monthMatch[1]}`;
  const activeGoalsMatch = normalized.match(/^(\d+) mục tiêu đang thực hiện$/);
  if (activeGoalsMatch) return `${activeGoalsMatch[1]} active goal${activeGoalsMatch[1] === '1' ? '' : 's'}`;
  const apiDisconnectedMatch = normalized.match(/^(.+): Chưa kết nối API$/);
  if (apiDisconnectedMatch) return `${translate(apiDisconnectedMatch[1])}: API not connected`;
  const walletFilterMatch = normalized.match(/^Lọc theo loại ví · (.+)$/);
  if (walletFilterMatch) return `Filter by wallet type · ${translate(walletFilterMatch[1])}`;
  const transactionFilterMatch = normalized.match(/^Lọc theo loại giao dịch · (.+)$/);
  if (transactionFilterMatch) return `Filter by transaction type · ${translate(transactionFilterMatch[1])}`;
  const walletTypeCountMatch = normalized.match(/^(\d+) loại$/);
  if (walletTypeCountMatch) return `${walletTypeCountMatch[1]} types`;
  const itemCountMatch = normalized.match(/^(\d+) bản nháp$/);
  if (itemCountMatch) return `${itemCountMatch[1]} draft${itemCountMatch[1] === '1' ? '' : 's'}`;
  const countPatterns = [
    [/^(\d+) bản ghi$/, '$1 records'],
    [/^(\d+) ví$/, '$1 wallets'],
    [/^(\d+) mục tiêu$/, '$1 goals'],
    [/^(\d+) lịch$/, '$1 schedules'],
    [/^(\d+) giao dịch$/, '$1 transactions'],
    [/^(\d+) danh mục chi tiêu đang theo dõi$/, '$1 expense categories tracked'],
    [/^(\d+) thông báo chưa đọc$/, '$1 unread notifications'],
    [/^Chưa đọc \((\d+)\)$/, 'Unread ($1)'],
    [/^Tất cả \((\d+)\)$/, 'All ($1)'],
    [/^Hạn mức ngân sách theo danh mục \(([^)]+)\)$/, 'Budget limits by category ($1)'],
    [/^Số dư tự nhập \((.+)\) \*$/, 'Custom balance ($1) *'],
    [/^Số tiền \((.+)\) \*$/, 'Amount ($1) *'],
    [/^\((.+)\)\. Đã chi ròng:$/, '($1). Net spent:'],
    [/^(\d+(?:[.,]\d+)?) triệu$/, '$1 million'],
    [/^Số lượng: (.+) chỉ$/, 'Quantity: $1 tael'],
    [/^(.+) chỉ$/, '$1 tael'],
    [/^Chưa kết nối API$/, 'API not connected'],
    [/^(.+)% · hạn (.+)$/, '$1% · due $2']
  ];
  for (const [pattern, replacement] of countPatterns) {
    const match = normalized.match(pattern);
    if (match) {
      const translated = replacement.replace(/\$(\d+)/g, (_, index) => match[Number(index)] || '');
      if (match[1] !== '1') return translated;
      return translated
        .replace(/records$/, 'record')
        .replace(/wallets$/, 'wallet')
        .replace(/goals$/, 'goal')
        .replace(/schedules$/, 'schedule')
        .replace(/transactions$/, 'transaction')
        .replace(/expense categories tracked$/, 'expense category tracked')
        .replace(/unread notifications$/, 'unread notification');
    }
  }
  const pieMonthMatch = normalized.match(/^Biểu đồ tròn · tháng (\d{4}-\d{2})$/);
  if (pieMonthMatch) return `Pie chart · ${pieMonthMatch[1]}`;
  return value;
}

function updateToggle(button) {
  const targetLanguage = language === 'vi' ? 'en' : 'vi';
  button.textContent = targetLanguage.toUpperCase();
  button.setAttribute('aria-label', targetLanguage === 'en' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang tiếng Việt');
  button.title = targetLanguage === 'en' ? 'Switch to English' : 'Chuyển sang tiếng Việt';
}

function processText(node) {
  const previous = textOriginals.get(node);
  const original = previous && node.nodeValue === previous.rendered ? previous.original : node.nodeValue;
  const translated = language === 'en' ? translate(original) : original;
  textOriginals.set(node, { original, rendered: translated });
  if (node.nodeValue !== translated) node.nodeValue = translated;
}

function processAttribute(element, name) {
  const values = attributeOriginals.get(element) || new Map();
  const previous = values.get(name);
  const current = element.getAttribute(name) || '';
  const original = previous && current === previous.rendered ? previous.original : current;
  const translated = language === 'en' ? translate(original) : original;
  values.set(name, { original, rendered: translated });
  attributeOriginals.set(element, values);
  if (current !== translated) element.setAttribute(name, translated);
}

function processNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!node.parentElement?.closest('[data-language-toggle]')) processText(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.matches('[data-language-toggle]')) return;
  for (const name of ['placeholder', 'title', 'aria-label', 'aria-description']) {
    if (node.hasAttribute(name)) processAttribute(node, name);
  }
  node.childNodes.forEach(processNode);
}

function updateLanguage(languageValue) {
  language = languageValue === 'en' ? 'en' : 'vi';
  document.documentElement.lang = language === 'en' ? 'en' : 'vi';
  if (document.title !== titleRendered) titleOriginal = document.title;
  titleRendered = language === 'en' ? translate(titleOriginal) : titleOriginal;
  document.title = titleRendered;
  document.querySelectorAll('[data-language-toggle]').forEach(updateToggle);
  updateLanguageSettings();
  processNode(document.body);
  document.dispatchEvent(new CustomEvent('wealthflow:languagechange', { detail: { language } }));
}

function updateLanguageSettings() {
  const languageLabel = document.querySelector('#app-language-label');
  const languageCode = document.querySelector('#app-language-code');
  if (languageLabel) languageLabel.textContent = language === 'en' ? 'English (UTF-8) · shared across the website' : 'Tiếng Việt (UTF-8) · đồng bộ trên toàn website';
  if (languageCode) languageCode.textContent = language === 'en' ? 'en-US' : 'vi-VN';
}

function readSavedLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === 'en' ? 'en' : 'vi';
  } catch (error) {
    console.warn('Could not read the saved language preference.', error);
    return 'vi';
  }
}

function saveLanguage(value) {
  try {
    localStorage.setItem(LANGUAGE_KEY, value);
  } catch (error) {
    console.warn('Could not save the language preference.', error);
  }
}

document.querySelectorAll('[data-language-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const nextLanguage = language === 'vi' ? 'en' : 'vi';
    saveLanguage(nextLanguage);
    updateLanguage(nextLanguage);
  });
});

updateLanguage(readSavedLanguage());
const observer = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'characterData') processText(record.target);
    else if (record.type === 'attributes') processAttribute(record.target, record.attributeName);
    else record.addedNodes.forEach(processNode);
  }
  updateLanguageSettings();
});
observer.observe(document.body, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: ['placeholder', 'title', 'aria-label', 'aria-description']
});
window.addEventListener('storage', event => {
  if (event.key === LANGUAGE_KEY) updateLanguage(event.newValue);
});

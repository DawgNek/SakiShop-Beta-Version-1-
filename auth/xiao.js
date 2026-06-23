function switchTab(tab) {
    document.getElementById('login-form').classList.remove('active-form');
    document.getElementById('register-form').classList.remove('active-form');
    document.getElementById('btn-login').classList.remove('active');
    document.getElementById('btn-register').classList.remove('active');

    if (tab === 'login') {
        document.getElementById('login-form').classList.add('active-form');
        document.getElementById('btn-login').classList.add('active');
    } else {
        document.getElementById('register-form').classList.add('active-form');
        document.getElementById('btn-register').classList.add('active');
    }
}

/* Hàm xử lý khi người dùng chọn tài khoản Google */
function handleGoogleLogin(response) {
    /* response.credential là chuỗi JWT chứa thông tin người dùng từ Google
       Trong thực tế, bạn sẽ dùng fetch() để gửi chuỗi này lên Backend 
    */
    
    let googleToken = response.credential;
    
    /* MÔ PHỎNG LOGIC BACKEND:
       Giả sử Backend kiểm tra database và thấy email này chưa từng đăng ký 
    */
    let isAccountExistsInDatabase = false; 
    
    if (isAccountExistsInDatabase) {
        alert("Đăng nhập thành công! Đang chuyển hướng...");
    } else {
        /* Nếu không có tài khoản, tự động chuyển sang trang đăng ký */
        alert("Tài khoản chưa tồn tại. Hệ thống sẽ chuyển bạn đến trang đăng ký!");
        
        switchTab('register');
        
        /* Bạn có thể giải mã token JWT ở Frontend (hoặc lấy từ Backend) 
           để tự động điền Tên hiển thị (display name) vào form đăng ký 
        */
    }
}
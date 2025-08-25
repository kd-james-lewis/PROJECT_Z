<?php
require "pdo.php"; // fichier de connexion PDO

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST["email"]);
    $password = $_POST["password"];
    $confirmPassword = $_POST["confirmPassword"];
    $firstName = trim($_POST["firstName"]);
    $lastName = trim($_POST["lastName"]);
    $tel = trim($_POST["tel"]);



    // Vérifier si email existe déjà
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        // die("Cet email est déjà utilisé.");
         echo <<<HTML
      <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - CollisWay</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="../CSS/style.css" rel="stylesheet">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-light fixed-top custom-navbar">
        <div class="container">
            <a class="navbar-brand" href="../index.html">
                <img src="../ICONES/collislogo.png" alt="CollisWay Logo" class="navbar-logo">
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link" href="../index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="about.html">About</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="how-it-works.html">How It Works</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="travellers.html">Find Travelers</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact.html">Contact</a>
                    </li>
                    <li class="nav-item d-lg-none d-block">
                        <a class="nav-link nav-cta-mobile" href="login.html">
                            <i class="fas fa-arrow-right me-2"></i>Get Started
                        </a>
                    </li>
                </ul>
                <div class="d-none d-lg-block">
                    <a class="navbar-cta" href="login.html">Get Started</a>
                </div>
        </div>
    </nav>

    <!-- Back to Top Button -->
    <button class="back-to-top" id="backToTop" aria-label="Back to top">
        <i class="fas fa-chevron-up"></i>
    </button>

    <!-- Hero Section -->
    <section class="page-hero login-hero">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-6 col-lg-5">
                    <div class="form-container">
                        <div class="text-center mb-4">
                            <i class="fas fa-suitcase-rolling text-primary font-weight-bold" style="font-size: 3rem;"></i>
                            <h2 class="mt-3 text-primary">Welcome to Collis</h2>
                            <p class="text-muted font-weight-bold">Join our community of travelers and senders</p>
                        </div>

                        <div class="auth-container">
                            <!-- Login Form -->
                            
                            <form id="loginForm" class="auth-form" method="post" action="../backend/login.php">
                                <h3 class="text-center mb-4">Sign In</h3>
                                
                                <div class="form-group">
                                    <input type="email" class="form-control" id="loginEmail" name="email" required>
                                    <label class="form-label">Email Address</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="loginPassword" name="password" required>
                                    <label class="form-label">Password</label>
                                </div>

                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" id="rememberMe">
                                    <label class="form-check-label text-secondary" for="rememberMe">
                                        Remember me
                                    </label>
                                </div>

                                <button type="submit" class="btn btn-form">Sign In</button>

                                <!-- <div class="text-center mt-3">
                                    <a href="#" class="text-muted">Forgot your password?</a>
                                </div> -->

                                <hr class="my-2">

                                <div class="text-center">
                                    <p class="mb-0 text-secondary">Don't have an account? <a href="#" class="toggle-form text-primary">Sign up here</a></p>
                                </div>
                            </form>

                            <!-- Register Form -->
                             <h4 style="color:red;">cette email est deja utiliser</h4>
                            <form id="registerForm" class="auth-form active" method="post" action="../backend/register.php" >
                                <h3 class="text-center mb-4">Create Account</h3>
                                
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <input type="text" class="form-control" id="firstName" name="firstName" required>
                                            <label class="form-label">First Name</label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <input type="text" class="form-control" id="lastName" name="lastName" required>
                                            <label class="form-label">Last Name</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <input type="email" class="form-control" id="registerEmail" name="email" required>
                                    <label class="form-label">Email Address</label>
                                </div>

                                <div class="form-group">
                                    <input type="tel" class="form-control" id="phone" name="tel" required>
                                    <label class="form-label">Phone Number</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="registerPassword" name="password" required>
                                    <label class="form-label">Password</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="confirmPassword" name="confirmPassword" required>
                                    <label class="form-label">Confirm Password</label>
                                </div>

                                <!-- <div class="form-group">
                                    <select class="form-control" id="userType" required>
                                        <option value="">Select User Type</option>
                                        <option value="traveler">Traveler (I have luggage space)</option>
                                        <option value="sender">Sender (I need to send items)</option>
                                        <option value="both">Both</option>
                                    </select>
                                    <label class="form-label">I am a...</label>
                                </div> -->

                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" id="agreeTerms" required>
                                    <label class="form-check-label text-secondary" for="agreeTerms">
                                        I agree to the <a href="terms.html" target="_blank">Terms & Conditions</a> and <a href="privacy.html" target="_blank">Privacy Policy</a>
                                    </label>
                                </div>

                                <!-- <div class="form-check mb-3">
                                    <input class="form-check-input text-secondary" type="checkbox" id="newsletter">
                                    <label class="form-check-label text-secondary" for="newsletter">
                                        Subscribe to our newsletter for updates and travel tips
                                    </label>
                                </div> -->

                                <button type="submit" class="btn btn-form">Create Account</button>

                                <hr class="my-4">

                                <div class="text-center">
                                    <p class="mb-0 text-secondary">Already have an account? <a href="#" class="toggle-form">Sign in here</a></p>
                                </div>
                            </form>
                        </div>

                        <!-- Social Login Options -->
                        <div class="social-login mt-4">
                            <div class="text-center mb-3">
                                <h2>Welcome back to <span class="text-primary">CollisWay</span></h2>
                            </div>
                            <div class="row">
                                <div class="col-6">
                                    <button class="btn btn-outline-secondary w-100 mb-2">
                                        <i class="fab fa-google me-2"></i>Google
                                    </button>
                                </div>
                                <div class="col-6">
                                    <button class="btn btn-outline-secondary w-100 mb-2">
                                        <i class="fab fa-facebook me-2"></i>Facebook
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="row">
                <div class="col-md-6">
                    <div class="footer-brand">
                        <i class="fas fa-suitcase-rolling me-2"></i>
                        <span>CollisWay</span>
                    </div>
                    <p class="footer-text">Connecting travelers and senders worldwide through secure luggage sharing.</p>
                </div>
                <div class="col-md-3">
                    <h6 class="footer-title">Quick Links</h6>
                    <ul class="footer-links">
                        <li><a href="../index.html">Home</a></li>
                        <li><a href="about.html">About</a></li>
                        <li><a href="how-it-works.html">How It Works</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="col-md-3">
                    <h6 class="footer-title">Legal</h6>
                    <ul class="footer-links">
                        <li><a href="terms.html">Terms & Conditions</a></li>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                    </ul>
                    <div class="social-links mt-3">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
            <hr class="footer-divider">
            <div class="row">
                <div class="col-12 text-center">
                    <p class="footer-copyright">&copy; 2025 CollisWay. All rights reserved.</p>
                </div>
            </div>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="/js/main.js"></script>
    <script src="../js/main.js"></script>
    
</body>
</html> 
HTML;

exit();
    }



    //  Vérifier que les mots de passe correspondent
    if ($password !== $confirmPassword) {
        
        // header("Location: register.php");
        //  die("Les mots de passe ne correspondent pas. <a href='register.php'>Réessayer</a>");
    
      echo <<<HTML
      <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - CollisWay</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="../CSS/style.css" rel="stylesheet">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg navbar-light fixed-top custom-navbar">
        <div class="container">
            <a class="navbar-brand" href="../index.html">
                <img src="../ICONES/collislogo.png" alt="CollisWay Logo" class="navbar-logo">
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link" href="../index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="about.html">About</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="how-it-works.html">How It Works</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="travellers.html">Find Travelers</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact.html">Contact</a>
                    </li>
                    <li class="nav-item d-lg-none d-block">
                        <a class="nav-link nav-cta-mobile" href="login.html">
                            <i class="fas fa-arrow-right me-2"></i>Get Started
                        </a>
                    </li>
                </ul>
                <div class="d-none d-lg-block">
                    <a class="navbar-cta" href="login.html">Get Started</a>
                </div>
        </div>
    </nav>

    <!-- Back to Top Button -->
    <button class="back-to-top" id="backToTop" aria-label="Back to top">
        <i class="fas fa-chevron-up"></i>
    </button>

    <!-- Hero Section -->
    <section class="page-hero login-hero">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-6 col-lg-5">
                    <div class="form-container">
                        <div class="text-center mb-4">
                            <i class="fas fa-suitcase-rolling text-primary font-weight-bold" style="font-size: 3rem;"></i>
                            <h2 class="mt-3 text-primary">Welcome to Collis</h2>
                            <p class="text-muted font-weight-bold">Join our community of travelers and senders</p>
                        </div>

                        <div class="auth-container">
                            <!-- Login Form -->
                            
                            <form id="loginForm" class="auth-form" method="post" action="../backend/login.php">
                                <h3 class="text-center mb-4">Sign In</h3>
                                
                                <div class="form-group">
                                    <input type="email" class="form-control" id="loginEmail" name="email" required>
                                    <label class="form-label">Email Address</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="loginPassword" name="password" required>
                                    <label class="form-label">Password</label>
                                </div>

                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" id="rememberMe">
                                    <label class="form-check-label text-secondary" for="rememberMe">
                                        Remember me
                                    </label>
                                </div>

                                <button type="submit" class="btn btn-form">Sign In</button>

                                <!-- <div class="text-center mt-3">
                                    <a href="#" class="text-muted">Forgot your password?</a>
                                </div> -->

                                <hr class="my-2">

                                <div class="text-center">
                                    <p class="mb-0 text-secondary">Don't have an account? <a href="#" class="toggle-form text-primary">Sign up here</a></p>
                                </div>
                            </form>

                            <!-- Register Form -->
                             <h4 style="color:red;">les mot de passe ne corespondent</h4>
                            <form id="registerForm" class="auth-form active" method="post" action="../backend/register.php" >
                                <h3 class="text-center mb-4">Create Account</h3>
                                
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <input type="text" class="form-control" id="firstName" name="firstName" required>
                                            <label class="form-label">First Name</label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <input type="text" class="form-control" id="lastName" name="lastName" required>
                                            <label class="form-label">Last Name</label>
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <input type="email" class="form-control" id="registerEmail" name="email" required>
                                    <label class="form-label">Email Address</label>
                                </div>

                                <div class="form-group">
                                    <input type="tel" class="form-control" id="phone" name="tel" required>
                                    <label class="form-label">Phone Number</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="registerPassword" name="password" required>
                                    <label class="form-label">Password</label>
                                </div>

                                <div class="form-group">
                                    <input type="password" class="form-control" id="confirmPassword" name="confirmPassword" required>
                                    <label class="form-label">Confirm Password</label>
                                </div>

                                <!-- <div class="form-group">
                                    <select class="form-control" id="userType" required>
                                        <option value="">Select User Type</option>
                                        <option value="traveler">Traveler (I have luggage space)</option>
                                        <option value="sender">Sender (I need to send items)</option>
                                        <option value="both">Both</option>
                                    </select>
                                    <label class="form-label">I am a...</label>
                                </div> -->

                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" id="agreeTerms" required>
                                    <label class="form-check-label text-secondary" for="agreeTerms">
                                        I agree to the <a href="terms.html" target="_blank">Terms & Conditions</a> and <a href="privacy.html" target="_blank">Privacy Policy</a>
                                    </label>
                                </div>

                                <!-- <div class="form-check mb-3">
                                    <input class="form-check-input text-secondary" type="checkbox" id="newsletter">
                                    <label class="form-check-label text-secondary" for="newsletter">
                                        Subscribe to our newsletter for updates and travel tips
                                    </label>
                                </div> -->

                                <button type="submit" class="btn btn-form">Create Account</button>

                                <hr class="my-4">

                                <div class="text-center">
                                    <p class="mb-0 text-secondary">Already have an account? <a href="#" class="toggle-form">Sign in here</a></p>
                                </div>
                            </form>
                        </div>

                        <!-- Social Login Options -->
                        <div class="social-login mt-4">
                            <div class="text-center mb-3">
                                <h2>Welcome back to <span class="text-primary">CollisWay</span></h2>
                            </div>
                            <div class="row">
                                <div class="col-6">
                                    <button class="btn btn-outline-secondary w-100 mb-2">
                                        <i class="fab fa-google me-2"></i>Google
                                    </button>
                                </div>
                                <div class="col-6">
                                    <button class="btn btn-outline-secondary w-100 mb-2">
                                        <i class="fab fa-facebook me-2"></i>Facebook
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="row">
                <div class="col-md-6">
                    <div class="footer-brand">
                        <i class="fas fa-suitcase-rolling me-2"></i>
                        <span>CollisWay</span>
                    </div>
                    <p class="footer-text">Connecting travelers and senders worldwide through secure luggage sharing.</p>
                </div>
                <div class="col-md-3">
                    <h6 class="footer-title">Quick Links</h6>
                    <ul class="footer-links">
                        <li><a href="../index.html">Home</a></li>
                        <li><a href="about.html">About</a></li>
                        <li><a href="how-it-works.html">How It Works</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="col-md-3">
                    <h6 class="footer-title">Legal</h6>
                    <ul class="footer-links">
                        <li><a href="terms.html">Terms & Conditions</a></li>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                    </ul>
                    <div class="social-links mt-3">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
            <hr class="footer-divider">
            <div class="row">
                <div class="col-12 text-center">
                    <p class="footer-copyright">&copy; 2025 CollisWay. All rights reserved.</p>
                </div>
            </div>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="/js/main.js"></script>
    <script src="../js/main.js"></script>
    
</body>
</html> 
HTML;

exit();

    }
 

else{
// Hasher le mot de passe
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insérer en BDD
    $stmt = $pdo->prepare("INSERT INTO users (firstName, lastName, email, tel, password) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$firstName, $lastName, $email, $tel, $hashedPassword]);

    // echo "Inscription réussie ! <a href='../landingP/login.html'>Se connecter</a>";
     header("Location: ../landingP/login.html");
}
}

?>
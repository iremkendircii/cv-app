# Frontend Architecture
## Premium Recruitment Mobile App

**Version**: 1.0  
**Last Updated**: 2024  
**Platform**: Mobile (iOS & Android)  
**Architecture Pattern**: Clean Architecture + Feature-First

---

## Table of Contents

1. [Technology Stack Decision](#1-technology-stack-decision)
2. [Architecture Overview](#2-architecture-overview)
3. [Folder Structure](#3-folder-structure)
4. [State Management](#4-state-management)
5. [Navigation Structure](#5-navigation-structure)
6. [Authentication Flow](#6-authentication-flow)
7. [Role-Based UI Rendering](#7-role-based-ui-rendering)
8. [Video Recording & Upload Flow](#8-video-recording--upload-flow)
9. [Smart Filtering UI Logic](#9-smart-filtering-ui-logic)
10. [Key Implementation Notes](#10-key-implementation-notes)

---

## 1. Technology Stack Decision

### 1.1 Framework Choice: Flutter

**Decision: Flutter**

**Justification:**

#### Performance
- **Native Compilation**: Flutter compiles to native ARM code, providing near-native performance
- **60 FPS**: Consistent 60fps rendering on both iOS and Android
- **No JavaScript Bridge**: Direct communication with native code eliminates bridge overhead
- **Video Processing**: Superior performance for video recording, encoding, and playback

#### UI/UX Excellence
- **Pixel-Perfect Design**: Complete control over every pixel, essential for premium design
- **Consistent Experience**: Identical UI across platforms (no platform-specific quirks)
- **Rich Animations**: Powerful animation framework for smooth micro-interactions
- **Custom Widgets**: Easy to create custom, reusable components matching design system

#### Video & Media Capabilities
- **Camera Plugin**: Robust `camera` package with excellent video recording support
- **Video Player**: High-performance `video_player` plugin
- **Image Processing**: Strong support for image manipulation and optimization
- **Background Processing**: Better support for uploads in background

#### Developer Experience
- **Hot Reload**: Instant UI updates during development
- **Strong Typing**: Dart's type system catches errors at compile time
- **Rich Ecosystem**: Extensive package ecosystem for all features needed
- **Single Codebase**: One codebase for both platforms reduces maintenance

#### Scalability
- **Clean Architecture**: Excellent support for layered architecture
- **Modular Design**: Easy to break into modules and packages
- **Code Reusability**: High code reuse between platforms
- **Future-Proof**: Active development and strong community support

#### Business Considerations
- **Faster Development**: Single codebase = faster time to market
- **Lower Maintenance**: One codebase to maintain instead of two
- **Cost Effective**: Reduced development and maintenance costs
- **Team Efficiency**: One team can work on both platforms

**Conclusion**: Flutter is the optimal choice for a premium video-first recruitment app requiring high performance, pixel-perfect design, and excellent video capabilities.

---

## 2. Architecture Overview

### 2.1 Architecture Pattern: Clean Architecture + Feature-First

We adopt **Clean Architecture** principles combined with a **Feature-First** organization:

```
┌─────────────────────────────────────────────────┐
│              Presentation Layer                  │
│  (UI, Widgets, State Management, Navigation)    │
└─────────────────────────────────────────────────┘
                      ↕
┌─────────────────────────────────────────────────┐
│              Domain Layer                        │
│  (Business Logic, Entities, Use Cases)           │
└─────────────────────────────────────────────────┘
                      ↕
┌─────────────────────────────────────────────────┐
│              Data Layer                          │
│  (Repositories, Data Sources, API, Cache)       │
└─────────────────────────────────────────────────┘
```

### 2.2 Key Principles

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Dependency Inversion**: Inner layers don't depend on outer layers
3. **Testability**: Business logic is independent of UI and data sources
4. **Scalability**: Easy to add new features without affecting existing code
5. **Maintainability**: Clear structure makes code easy to understand and modify

### 2.3 Layer Responsibilities

**Presentation Layer:**
- UI widgets and screens
- State management (Bloc/Cubit)
- User interactions
- Navigation
- Input validation (UI level)

**Domain Layer:**
- Business logic
- Entities (pure Dart classes)
- Use cases (application-specific business rules)
- Repository interfaces
- Value objects

**Data Layer:**
- Repository implementations
- Data sources (API, Local DB, Cache)
- Data models (DTOs)
- API clients
- Local storage

---

## 3. Folder Structure

### 3.1 Root Structure

```
lib/
├── core/                          # Core functionality
│   ├── constants/                # App-wide constants
│   ├── errors/                   # Error handling
│   ├── network/                  # Network configuration
│   ├── storage/                  # Local storage
│   ├── utils/                    # Utility functions
│   └── theme/                    # Theme configuration
│
├── data/                         # Data layer
│   ├── datasources/              # Data sources (API, Local)
│   ├── models/                   # Data models (DTOs)
│   └── repositories/             # Repository implementations
│
├── domain/                       # Domain layer
│   ├── entities/                 # Business entities
│   ├── repositories/              # Repository interfaces
│   └── usecases/                 # Business use cases
│
├── presentation/                 # Presentation layer
│   ├── features/                 # Feature modules
│   ├── shared/                   # Shared UI components
│   └── routes/                   # Navigation routes
│
└── main.dart                     # App entry point
```

### 3.2 Core Directory

```
core/
├── constants/
│   ├── app_constants.dart        # App-wide constants
│   ├── api_constants.dart        # API endpoints
│   ├── storage_keys.dart         # Storage key constants
│   └── route_names.dart          # Route name constants
│
├── errors/
│   ├── exceptions.dart           # Custom exceptions
│   ├── failures.dart             # Failure classes
│   └── error_handler.dart        # Error handling logic
│
├── network/
│   ├── api_client.dart           # HTTP client setup
│   ├── interceptors.dart         # Request/response interceptors
│   ├── network_info.dart         # Network connectivity checker
│   └── api_exceptions.dart       # API-specific exceptions
│
├── storage/
│   ├── local_storage.dart        # Local storage interface
│   ├── secure_storage.dart       # Secure storage (tokens)
│   └── cache_manager.dart        # Cache management
│
├── utils/
│   ├── validators.dart           # Input validators
│   ├── formatters.dart           # Data formatters
│   ├── extensions.dart           # Dart extensions
│   └── helpers.dart              # Helper functions
│
└── theme/
    ├── app_theme.dart            # Theme configuration
    ├── app_colors.dart           # Color definitions
    ├── app_text_styles.dart      # Text styles
    └── app_spacing.dart          # Spacing constants
```

### 3.3 Feature Structure

Each feature follows the same structure:

```
presentation/features/
├── auth/                         # Authentication feature
│   ├── data/
│   │   ├── datasources/
│   │   │   ├── auth_remote_datasource.dart
│   │   │   └── auth_local_datasource.dart
│   │   ├── models/
│   │   │   ├── user_model.dart
│   │   │   └── auth_response_model.dart
│   │   └── repositories/
│   │       └── auth_repository_impl.dart
│   │
│   ├── domain/
│   │   ├── entities/
│   │   │   └── user.dart
│   │   ├── repositories/
│   │   │   └── auth_repository.dart
│   │   └── usecases/
│   │       ├── login_usecase.dart
│   │       ├── signup_usecase.dart
│   │       ├── logout_usecase.dart
│   │       └── get_current_user_usecase.dart
│   │
│   └── presentation/
│       ├── bloc/
│       │   ├── auth_bloc.dart
│       │   ├── auth_event.dart
│       │   └── auth_state.dart
│       ├── pages/
│       │   ├── login_page.dart
│       │   ├── signup_page.dart
│       │   └── onboarding_page.dart
│       └── widgets/
│           ├── login_form.dart
│           └── social_login_button.dart
│
├── jobs/                         # Job discovery feature
│   ├── data/
│   ├── domain/
│   └── presentation/
│       ├── bloc/
│       ├── pages/
│       │   ├── jobs_feed_page.dart
│       │   ├── job_details_page.dart
│       │   └── saved_jobs_page.dart
│       └── widgets/
│           ├── job_card.dart
│           ├── job_filters.dart
│           └── job_search_bar.dart
│
├── applications/                 # Application management
│   ├── data/
│   ├── domain/
│   └── presentation/
│       ├── bloc/
│       ├── pages/
│       │   ├── applications_dashboard_page.dart
│       │   └── application_status_page.dart
│       └── widgets/
│
├── profile/                      # Profile management
│   ├── data/
│   ├── domain/
│   └── presentation/
│       ├── bloc/
│       ├── pages/
│       │   ├── profile_page.dart
│       │   ├── edit_profile_page.dart
│       │   └── video_cv_recording_page.dart
│       └── widgets/
│
├── messages/                     # Messaging feature
│   ├── data/
│   ├── domain/
│   └── presentation/
│       ├── bloc/
│       ├── pages/
│       │   ├── messages_inbox_page.dart
│       │   └── message_thread_page.dart
│       └── widgets/
│
├── employer/                     # Employer-specific features
│   ├── data/
│   ├── domain/
│   └── presentation/
│       ├── bloc/
│       ├── pages/
│       │   ├── employer_dashboard_page.dart
│       │   ├── candidate_pipeline_page.dart
│       │   ├── create_job_page.dart
│       │   └── candidate_profile_page.dart
│       └── widgets/
│
└── video/                        # Video feature module
    ├── data/
    ├── domain/
    └── presentation/
        ├── bloc/
        ├── pages/
        ├── widgets/
        │   ├── video_recorder_widget.dart
        │   ├── video_player_widget.dart
        │   └── video_thumbnail_widget.dart
        └── services/
            └── video_upload_service.dart
```

### 3.4 Shared Components

```
presentation/shared/
├── widgets/                      # Reusable widgets
│   ├── buttons/
│   │   ├── primary_button.dart
│   │   ├── secondary_button.dart
│   │   └── icon_button.dart
│   ├── cards/
│   │   ├── standard_card.dart
│   │   └── elevated_card.dart
│   ├── inputs/
│   │   ├── app_text_input.dart
│   │   ├── search_input.dart
│   │   └── app_select.dart
│   ├── filters/
│   │   ├── filter_chip.dart
│   │   └── filter_bottom_sheet.dart
│   ├── video/
│   │   ├── video_thumbnail.dart
│   │   └── video_player_controls.dart
│   ├── feedback/
│   │   ├── loading_indicator.dart
│   │   ├── skeleton_loader.dart
│   │   └── empty_state.dart
│   └── layout/
│       ├── app_scaffold.dart
│       └── section_divider.dart
│
├── services/                     # Shared services
│   ├── permission_service.dart
│   ├── notification_service.dart
│   └── analytics_service.dart
│
└── mixins/                       # Reusable mixins
    ├── validation_mixin.dart
    └── loading_mixin.dart
```

---

## 4. State Management

### 4.1 Choice: BLoC Pattern

**Decision: BLoC (Business Logic Component) Pattern with Cubit**

**Justification:**
- **Separation of Concerns**: Business logic separated from UI
- **Testability**: Easy to test business logic independently
- **Predictability**: Unidirectional data flow
- **Reusability**: Business logic can be reused across widgets
- **Performance**: Efficient state updates with minimal rebuilds
- **Tooling**: Excellent debugging tools (BlocObserver, BlocDevTools)

### 4.2 State Management Structure

```
feature/presentation/bloc/
├── feature_bloc.dart             # Main BLoC
├── feature_event.dart            # Events
├── feature_state.dart            # States
└── feature_cubit.dart            # Cubit (simpler alternative)
```

### 4.3 Example: Jobs Feature BLoC

```dart
// jobs/presentation/bloc/jobs_event.dart
abstract class JobsEvent {}

class LoadJobs extends JobsEvent {
  final Map<String, dynamic>? filters;
  LoadJobs({this.filters});
}

class RefreshJobs extends JobsEvent {}

class LoadMoreJobs extends JobsEvent {}

class ToggleJobSave extends JobsEvent {
  final String jobId;
  ToggleJobSave(this.jobId);
}

class ApplyFilters extends JobsEvent {
  final JobFilters filters;
  ApplyFilters(this.filters);
}

// jobs/presentation/bloc/jobs_state.dart
abstract class JobsState {}

class JobsInitial extends JobsState {}

class JobsLoading extends JobsState {}

class JobsLoaded extends JobsState {
  final List<Job> jobs;
  final bool hasMore;
  final JobFilters? activeFilters;
  
  JobsLoaded({
    required this.jobs,
    this.hasMore = true,
    this.activeFilters,
  });
  
  JobsLoaded copyWith({
    List<Job>? jobs,
    bool? hasMore,
    JobFilters? activeFilters,
  }) {
    return JobsLoaded(
      jobs: jobs ?? this.jobs,
      hasMore: hasMore ?? this.hasMore,
      activeFilters: activeFilters ?? this.activeFilters,
    );
  }
}

class JobsError extends JobsState {
  final String message;
  JobsError(this.message);
}

// jobs/presentation/bloc/jobs_bloc.dart
class JobsBloc extends Bloc<JobsEvent, JobsState> {
  final GetJobsUseCase getJobsUseCase;
  final SaveJobUseCase saveJobUseCase;
  final ApplyJobUseCase applyJobUseCase;
  
  JobsBloc({
    required this.getJobsUseCase,
    required this.saveJobUseCase,
    required this.applyJobUseCase,
  }) : super(JobsInitial()) {
    on<LoadJobs>(_onLoadJobs);
    on<RefreshJobs>(_onRefreshJobs);
    on<LoadMoreJobs>(_onLoadMoreJobs);
    on<ToggleJobSave>(_onToggleJobSave);
    on<ApplyFilters>(_onApplyFilters);
  }
  
  Future<void> _onLoadJobs(
    LoadJobs event,
    Emitter<JobsState> emit,
  ) async {
    emit(JobsLoading());
    
    final result = await getJobsUseCase(
      GetJobsParams(filters: event.filters),
    );
    
    result.fold(
      (failure) => emit(JobsError(failure.message)),
      (jobs) => emit(JobsLoaded(jobs: jobs)),
    );
  }
  
  Future<void> _onRefreshJobs(
    RefreshJobs event,
    Emitter<JobsState> emit,
  ) async {
    final currentState = state;
    if (currentState is JobsLoaded) {
      add(LoadJobs(filters: currentState.activeFilters?.toMap()));
    }
  }
  
  Future<void> _onLoadMoreJobs(
    LoadMoreJobs event,
    Emitter<JobsState> emit,
  ) async {
    final currentState = state;
    if (currentState is JobsLoaded && currentState.hasMore) {
      // Load more logic
    }
  }
  
  Future<void> _onToggleJobSave(
    ToggleJobSave event,
    Emitter<JobsState> emit,
  ) async {
    final result = await saveJobUseCase(SaveJobParams(jobId: event.jobId));
    
    result.fold(
      (failure) => emit(JobsError(failure.message)),
      (_) {
        // Update local state
        final currentState = state;
        if (currentState is JobsLoaded) {
          final updatedJobs = currentState.jobs.map((job) {
            if (job.id == event.jobId) {
              return job.copyWith(isSaved: !job.isSaved);
            }
            return job;
          }).toList();
          
          emit(currentState.copyWith(jobs: updatedJobs));
        }
      },
    );
  }
  
  Future<void> _onApplyFilters(
    ApplyFilters event,
    Emitter<JobsState> emit,
  ) async {
    add(LoadJobs(filters: event.filters.toMap()));
  }
}
```

### 4.4 Global State Management

For app-wide state (theme, authentication, user preferences):

```dart
// core/bloc/app_bloc.dart
class AppBloc extends Bloc<AppEvent, AppState> {
  final GetCurrentUserUseCase getCurrentUserUseCase;
  final CheckAuthStatusUseCase checkAuthStatusUseCase;
  
  AppBloc({
    required this.getCurrentUserUseCase,
    required this.checkAuthStatusUseCase,
  }) : super(AppInitial()) {
    on<AppStarted>(_onAppStarted);
    on<UserLoggedIn>(_onUserLoggedIn);
    on<UserLoggedOut>(_onUserLoggedOut);
    on<ThemeChanged>(_onThemeChanged);
  }
  
  Future<void> _onAppStarted(
    AppStarted event,
    Emitter<AppState> emit,
  ) async {
    final authResult = await checkAuthStatusUseCase(NoParams());
    
    authResult.fold(
      (_) => emit(AppUnauthenticated()),
      (user) => emit(AppAuthenticated(user: user)),
    );
  }
}
```

### 4.5 State Management Best Practices

1. **Use Cubit for Simple State**: Use Cubit instead of BLoC for simple state management
2. **Immutable States**: All states should be immutable
3. **State Copying**: Use `copyWith` for state updates
4. **Error Handling**: Always handle both success and failure cases
5. **Loading States**: Provide clear loading states for async operations
6. **State Persistence**: Persist critical state (user preferences, filters)

---

## 5. Navigation Structure

### 5.1 Navigation Choice: GoRouter

**Decision: GoRouter (from go_router package)**

**Justification:**
- **Declarative Routing**: Type-safe route definitions
- **Deep Linking**: Excellent support for deep links
- **Nested Navigation**: Support for complex navigation structures
- **Route Guards**: Built-in support for authentication guards
- **URL-based**: Web-friendly (for future web support)

### 5.2 Route Structure

```dart
// presentation/routes/app_router.dart
class AppRouter {
  static final GoRouter router = GoRouter(
    initialLocation: '/splash',
    redirect: _handleRedirect,
    routes: [
      // Splash
      GoRoute(
        path: '/splash',
        name: 'splash',
        builder: (context, state) => const SplashPage(),
      ),
      
      // Auth Routes
      GoRoute(
        path: '/auth',
        name: 'auth',
        builder: (context, state) => const AuthWrapper(),
        routes: [
          GoRoute(
            path: 'login',
            name: 'login',
            builder: (context, state) => const LoginPage(),
          ),
          GoRoute(
            path: 'signup',
            name: 'signup',
            builder: (context, state) => const SignupPage(),
          ),
          GoRoute(
            path: 'onboarding',
            name: 'onboarding',
            builder: (context, state) => const OnboardingPage(),
          ),
        ],
      ),
      
      // Main App (Protected Routes)
      GoRoute(
        path: '/',
        name: 'main',
        builder: (context, state) => const MainWrapper(),
        routes: [
          // Job Seeker Routes
          GoRoute(
            path: 'jobs',
            name: 'jobs',
            builder: (context, state) => const JobsFeedPage(),
            routes: [
              GoRoute(
                path: ':id',
                name: 'job-details',
                builder: (context, state) {
                  final jobId = state.pathParameters['id']!;
                  return JobDetailsPage(jobId: jobId);
                },
              ),
            ],
          ),
          GoRoute(
            path: 'applications',
            name: 'applications',
            builder: (context, state) => const ApplicationsDashboardPage(),
            routes: [
              GoRoute(
                path: ':id',
                name: 'application-details',
                builder: (context, state) {
                  final appId = state.pathParameters['id']!;
                  return ApplicationStatusPage(applicationId: appId);
                },
              ),
            ],
          ),
          GoRoute(
            path: 'messages',
            name: 'messages',
            builder: (context, state) => const MessagesInboxPage(),
            routes: [
              GoRoute(
                path: ':id',
                name: 'message-thread',
                builder: (context, state) {
                  final threadId = state.pathParameters['id']!;
                  return MessageThreadPage(threadId: threadId);
                },
              ),
            ],
          ),
          GoRoute(
            path: 'profile',
            name: 'profile',
            builder: (context, state) => const ProfilePage(),
            routes: [
              GoRoute(
                path: 'edit',
                name: 'edit-profile',
                builder: (context, state) => const EditProfilePage(),
              ),
              GoRoute(
                path: 'video-cv',
                name: 'video-cv',
                builder: (context, state) => const VideoCVRecordingPage(),
              ),
            ],
          ),
          
          // Employer Routes
          GoRoute(
            path: 'employer',
            name: 'employer',
            builder: (context, state) => const EmployerWrapper(),
            routes: [
              GoRoute(
                path: 'dashboard',
                name: 'employer-dashboard',
                builder: (context, state) => const EmployerDashboardPage(),
              ),
              GoRoute(
                path: 'jobs',
                name: 'employer-jobs',
                builder: (context, state) => const EmployerJobsPage(),
                routes: [
                  GoRoute(
                    path: 'create',
                    name: 'create-job',
                    builder: (context, state) => const CreateJobPage(),
                  ),
                  GoRoute(
                    path: ':id',
                    name: 'employer-job-details',
                    builder: (context, state) {
                      final jobId = state.pathParameters['id']!;
                      return EmployerJobDetailsPage(jobId: jobId);
                    },
                  ),
                ],
              ),
              GoRoute(
                path: 'candidates',
                name: 'candidates',
                builder: (context, state) => const CandidatePipelinePage(),
                routes: [
                  GoRoute(
                    path: ':id',
                    name: 'candidate-profile',
                    builder: (context, state) {
                      final candidateId = state.pathParameters['id']!;
                      return CandidateProfilePage(candidateId: candidateId);
                    },
                  ),
                ],
              ),
            ],
          ),
        ],
      ),
    ],
  );
  
  static String? _handleRedirect(BuildContext context, GoRouterState state) {
    final authBloc = context.read<AuthBloc>();
    final authState = authBloc.state;
    final isAuthenticated = authState is AuthAuthenticated;
    final isAuthRoute = state.matchedLocation.startsWith('/auth');
    final isSplashRoute = state.matchedLocation == '/splash';
    
    // If on splash, allow
    if (isSplashRoute) return null;
    
    // If not authenticated and not on auth route, redirect to login
    if (!isAuthenticated && !isAuthRoute) {
      return '/auth/login';
    }
    
    // If authenticated and on auth route, redirect to home
    if (isAuthenticated && isAuthRoute) {
      return '/';
    }
    
    return null;
  }
}
```

### 5.3 Bottom Navigation

```dart
// presentation/shared/widgets/main_navigation.dart
class MainNavigation extends StatelessWidget {
  final int currentIndex;
  final Function(int) onTap;
  
  const MainNavigation({
    required this.currentIndex,
    required this.onTap,
  });
  
  @override
  Widget build(BuildContext context) {
    final userRole = context.select((AuthBloc bloc) => bloc.state.user?.role);
    
    if (userRole == UserRole.employer) {
      return _buildEmployerNavigation(context);
    }
    
    return _buildJobSeekerNavigation(context);
  }
  
  Widget _buildJobSeekerNavigation(BuildContext context) {
    return BottomNavigationBar(
      currentIndex: currentIndex,
      onTap: onTap,
      type: BottomNavigationBarType.fixed,
      items: const [
        BottomNavigationBarItem(
          icon: Icon(Icons.home),
          label: 'Jobs',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.work),
          label: 'Applications',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.message),
          label: 'Messages',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.person),
          label: 'Profile',
        ),
      ],
    );
  }
  
  Widget _buildEmployerNavigation(BuildContext context) {
    return BottomNavigationBar(
      currentIndex: currentIndex,
      onTap: onTap,
      type: BottomNavigationBarType.fixed,
      items: const [
        BottomNavigationBarItem(
          icon: Icon(Icons.dashboard),
          label: 'Dashboard',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.work),
          label: 'Jobs',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.people),
          label: 'Candidates',
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.person),
          label: 'Profile',
        ),
      ],
    );
  }
}
```

---

## 6. Authentication Flow

### 6.1 Authentication Architecture

```
┌─────────────┐
│  Splash     │ → Check Auth Status
└─────────────┘
      │
      ├─→ Authenticated → Main App
      │
      └─→ Not Authenticated → Auth Flow
              │
              ├─→ Onboarding (First Time)
              │
              └─→ Login/Signup
```

### 6.2 Authentication Implementation

```dart
// auth/presentation/bloc/auth_bloc.dart
class AuthBloc extends Bloc<AuthEvent, AuthState> {
  final LoginUseCase loginUseCase;
  final SignupUseCase signupUseCase;
  final LogoutUseCase logoutUseCase;
  final GetCurrentUserUseCase getCurrentUserUseCase;
  final RefreshTokenUseCase refreshTokenUseCase;
  
  AuthBloc({
    required this.loginUseCase,
    required this.signupUseCase,
    required this.logoutUseCase,
    required this.getCurrentUserUseCase,
    required this.refreshTokenUseCase,
  }) : super(AuthInitial()) {
    on<AuthStarted>(_onAuthStarted);
    on<LoginRequested>(_onLoginRequested);
    on<SignupRequested>(_onSignupRequested);
    on<LogoutRequested>(_onLogoutRequested);
    on<TokenRefreshRequested>(_onTokenRefreshRequested);
  }
  
  Future<void> _onAuthStarted(
    AuthStarted event,
    Emitter<AuthState> emit,
  ) async {
    emit(AuthLoading());
    
    final result = await getCurrentUserUseCase(NoParams());
    
    result.fold(
      (_) => emit(AuthUnauthenticated()),
      (user) => emit(AuthAuthenticated(user: user)),
    );
  }
  
  Future<void> _onLoginRequested(
    LoginRequested event,
    Emitter<AuthState> emit,
  ) async {
    emit(AuthLoading());
    
    final result = await loginUseCase(
      LoginParams(
        email: event.email,
        password: event.password,
      ),
    );
    
    result.fold(
      (failure) => emit(AuthError(failure.message)),
      (user) => emit(AuthAuthenticated(user: user)),
    );
  }
  
  Future<void> _onSignupRequested(
    SignupRequested event,
    Emitter<AuthState> emit,
  ) async {
    emit(AuthLoading());
    
    final result = await signupUseCase(
      SignupParams(
        email: event.email,
        password: event.password,
        role: event.role,
      ),
    );
    
    result.fold(
      (failure) => emit(AuthError(failure.message)),
      (user) => emit(AuthAuthenticated(user: user)),
    );
  }
  
  Future<void> _onLogoutRequested(
    LogoutRequested event,
    Emitter<AuthState> emit,
  ) async {
    final result = await logoutUseCase(NoParams());
    
    result.fold(
      (_) => null, // Logout even if API call fails
      (_) => null,
    );
    
    emit(AuthUnauthenticated());
  }
  
  Future<void> _onTokenRefreshRequested(
    TokenRefreshRequested event,
    Emitter<AuthState> emit,
  ) async {
    final result = await refreshTokenUseCase(NoParams());
    
    result.fold(
      (failure) => emit(AuthUnauthenticated()),
      (tokens) {
        // Tokens refreshed, state remains authenticated
        final currentState = state;
        if (currentState is AuthAuthenticated) {
          emit(currentState.copyWith(tokens: tokens));
        }
      },
    );
  }
}
```

### 6.3 Token Management

```dart
// core/network/token_interceptor.dart
class TokenInterceptor extends Interceptor {
  final SecureStorage secureStorage;
  final AuthBloc authBloc;
  
  TokenInterceptor({
    required this.secureStorage,
    required this.authBloc,
  });
  
  @override
  void onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    final token = await secureStorage.getAccessToken();
    
    if (token != null) {
      options.headers['Authorization'] = 'Bearer $token';
    }
    
    handler.next(options);
  }
  
  @override
  void onError(
    DioError err,
    ErrorInterceptorHandler handler,
  ) async {
    if (err.response?.statusCode == 401) {
      // Try to refresh token
      authBloc.add(TokenRefreshRequested());
      
      // Retry request with new token
      final newToken = await secureStorage.getAccessToken();
      if (newToken != null) {
        err.requestOptions.headers['Authorization'] = 'Bearer $newToken';
        final response = await Dio().fetch(err.requestOptions);
        return handler.resolve(response);
      }
    }
    
    handler.next(err);
  }
}
```

### 6.4 Authentication Guard

```dart
// presentation/routes/auth_guard.dart
class AuthGuard {
  static bool isAuthenticated(BuildContext context) {
    final authState = context.read<AuthBloc>().state;
    return authState is AuthAuthenticated;
  }
  
  static bool requiresOnboarding(BuildContext context) {
    if (!isAuthenticated(context)) return false;
    
    final authState = context.read<AuthBloc>().state;
    if (authState is AuthAuthenticated) {
      return !authState.user.hasCompletedOnboarding;
    }
    
    return false;
  }
}
```

---

## 7. Role-Based UI Rendering

### 7.1 User Role System

```dart
// domain/entities/user.dart
enum UserRole {
  jobSeeker,
  employer,
  admin,
}

class User extends Equatable {
  final String id;
  final String email;
  final String? name;
  final UserRole role;
  final bool hasCompletedOnboarding;
  final UserProfile? profile;
  
  const User({
    required this.id,
    required this.email,
    this.name,
    required this.role,
    this.hasCompletedOnboarding = false,
    this.profile,
  });
  
  bool get isJobSeeker => role == UserRole.jobSeeker;
  bool get isEmployer => role == UserRole.employer;
  bool get isAdmin => role == UserRole.admin;
}
```

### 7.2 Role-Based Widget Rendering

```dart
// presentation/shared/widgets/role_based_widget.dart
class RoleBasedWidget extends StatelessWidget {
  final Widget jobSeekerWidget;
  final Widget employerWidget;
  final Widget? adminWidget;
  final Widget? fallbackWidget;
  
  const RoleBasedWidget({
    required this.jobSeekerWidget,
    required this.employerWidget,
    this.adminWidget,
    this.fallbackWidget,
  });
  
  @override
  Widget build(BuildContext context) {
    final user = context.select((AuthBloc bloc) => bloc.state.user);
    
    if (user == null) {
      return fallbackWidget ?? const SizedBox.shrink();
    }
    
    switch (user.role) {
      case UserRole.jobSeeker:
        return jobSeekerWidget;
      case UserRole.employer:
        return employerWidget;
      case UserRole.admin:
        return adminWidget ?? fallbackWidget ?? const SizedBox.shrink();
    }
  }
}
```

### 7.3 Role-Based Navigation

```dart
// presentation/shared/widgets/main_wrapper.dart
class MainWrapper extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return BlocBuilder<AuthBloc, AuthState>(
      builder: (context, state) {
        if (state is AuthAuthenticated) {
          final user = state.user;
          
          if (user.isJobSeeker) {
            return JobSeekerMainScaffold();
          } else if (user.isEmployer) {
            return EmployerMainScaffold();
          }
        }
        
        return const SplashPage();
      },
    );
  }
}

class JobSeekerMainScaffold extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: const RouterOutlet(),
      bottomNavigationBar: MainNavigation(
        currentIndex: _getCurrentIndex(context),
        onTap: (index) => _navigateToTab(context, index),
      ),
    );
  }
  
  int _getCurrentIndex(BuildContext context) {
    final location = GoRouterState.of(context).matchedLocation;
    
    if (location.startsWith('/jobs')) return 0;
    if (location.startsWith('/applications')) return 1;
    if (location.startsWith('/messages')) return 2;
    if (location.startsWith('/profile')) return 3;
    
    return 0;
  }
  
  void _navigateToTab(BuildContext context, int index) {
    switch (index) {
      case 0:
        context.go('/jobs');
        break;
      case 1:
        context.go('/applications');
        break;
      case 2:
        context.go('/messages');
        break;
      case 3:
        context.go('/profile');
        break;
    }
  }
}
```

### 7.4 Feature Gating

```dart
// core/utils/feature_gate.dart
class FeatureGate {
  static bool canAccessFeature(
    BuildContext context,
    String feature,
  ) {
    final user = context.read<AuthBloc>().state.user;
    if (user == null) return false;
    
    // Check user role permissions
    switch (feature) {
      case 'create_job':
        return user.isEmployer;
      case 'apply_job':
        return user.isJobSeeker;
      case 'view_analytics':
        return user.isEmployer || user.isAdmin;
      default:
        return true;
    }
  }
  
  static Widget gate(
    BuildContext context,
    String feature,
    Widget child,
  ) {
    if (canAccessFeature(context, feature)) {
      return child;
    }
    
    return const SizedBox.shrink();
  }
}
```

---

## 8. Video Recording & Upload Flow

### 8.1 Video Recording Architecture

```
┌─────────────────┐
│  Record Video   │
└─────────────────┘
       │
       ├─→ Camera Service
       │   ├─→ Initialize Camera
       │   ├─→ Start Recording
       │   └─→ Stop Recording
       │
       └─→ Video Processing
           ├─→ Trim/Edit
           ├─→ Compress
           └─→ Generate Thumbnail
               │
               └─→ Upload Service
                   ├─→ Chunk Upload
                   ├─→ Progress Tracking
                   └─→ Completion
```

### 8.2 Video Recording Service

```dart
// video/presentation/services/video_recording_service.dart
class VideoRecordingService {
  CameraController? _controller;
  bool _isRecording = false;
  String? _currentVideoPath;
  
  Future<void> initializeCamera({
    CameraLensDirection direction = CameraLensDirection.back,
  }) async {
    final cameras = await availableCameras();
    final camera = cameras.firstWhere(
      (camera) => camera.lensDirection == direction,
    );
    
    _controller = CameraController(
      camera,
      ResolutionPreset.high,
      enableAudio: true,
    );
    
    await _controller!.initialize();
  }
  
  Future<String> startRecording() async {
    if (_controller == null || !_controller!.value.isInitialized) {
      throw Exception('Camera not initialized');
    }
    
    if (_isRecording) {
      throw Exception('Already recording');
    }
    
    final directory = await getTemporaryDirectory();
    final timestamp = DateTime.now().millisecondsSinceEpoch;
    _currentVideoPath = '${directory.path}/video_$timestamp.mp4';
    
    await _controller!.startVideoRecording();
    _isRecording = true;
    
    return _currentVideoPath!;
  }
  
  Future<String?> stopRecording() async {
    if (!_isRecording) {
      return null;
    }
    
    final videoFile = await _controller!.stopVideoRecording();
    _isRecording = false;
    
    return videoFile.path;
  }
  
  Future<void> switchCamera() async {
    if (_controller == null) return;
    
    final currentDirection = _controller!.description.lensDirection;
    final newDirection = currentDirection == CameraLensDirection.back
        ? CameraLensDirection.front
        : CameraLensDirection.back;
    
    await _controller!.dispose();
    await initializeCamera(direction: newDirection);
  }
  
  Future<File?> trimVideo({
    required String inputPath,
    required Duration start,
    required Duration end,
  }) async {
    final directory = await getTemporaryDirectory();
    final outputPath = '${directory.path}/trimmed_${DateTime.now().millisecondsSinceEpoch}.mp4';
    
    // Use FFmpeg or video_editor package
    // Implementation depends on chosen package
    
    return File(outputPath);
  }
  
  Future<File> compressVideo(String inputPath) async {
    final directory = await getTemporaryDirectory();
    final outputPath = '${directory.path}/compressed_${DateTime.now().millisecondsSinceEpoch}.mp4';
    
    // Use video_compress package
    final compressedFile = await VideoCompress.compressVideo(
      inputPath,
      quality: VideoQuality.MediumQuality,
      deleteOrigin: false,
    );
    
    return File(compressedFile!.path);
  }
  
  Future<File> generateThumbnail(String videoPath) async {
    final directory = await getTemporaryDirectory();
    final thumbnailPath = '${directory.path}/thumb_${DateTime.now().millisecondsSinceEpoch}.jpg';
    
    final thumbnail = await VideoCompress.getFileThumbnail(
      videoPath,
      quality: 75,
    );
    
    return thumbnail;
  }
  
  void dispose() {
    _controller?.dispose();
    _controller = null;
  }
}
```

### 8.3 Video Upload Service

```dart
// video/presentation/services/video_upload_service.dart
class VideoUploadService {
  final ApiClient apiClient;
  final int chunkSize = 5 * 1024 * 1024; // 5MB chunks
  
  VideoUploadService({required this.apiClient});
  
  Future<Either<Failure, String>> uploadVideo({
    required File videoFile,
    required String uploadUrl,
    required Function(double) onProgress,
    String? videoId,
  }) async {
    try {
      final fileSize = await videoFile.length();
      final totalChunks = (fileSize / chunkSize).ceil();
      
      String? finalVideoId = videoId;
      
      // Initialize upload if no videoId
      if (finalVideoId == null) {
        final initResult = await _initializeUpload(
          fileName: videoFile.path.split('/').last,
          fileSize: fileSize,
        );
        
        initResult.fold(
          (failure) => return Left(failure),
          (id) => finalVideoId = id,
        );
      }
      
      // Upload chunks
      final fileBytes = await videoFile.readAsBytes();
      
      for (int i = 0; i < totalChunks; i++) {
        final start = i * chunkSize;
        final end = (start + chunkSize < fileSize)
            ? start + chunkSize
            : fileSize;
        
        final chunk = fileBytes.sublist(start, end);
        
        final result = await _uploadChunk(
          videoId: finalVideoId!,
          chunkIndex: i,
          totalChunks: totalChunks,
          chunk: chunk,
        );
        
        result.fold(
          (failure) => return Left(failure),
          (_) {
            final progress = ((i + 1) / totalChunks) * 100;
            onProgress(progress);
          },
        );
      }
      
      // Finalize upload
      final finalizeResult = await _finalizeUpload(finalVideoId!);
      
      return finalizeResult.fold(
        (failure) => Left(failure),
        (videoUrl) => Right(videoUrl),
      );
    } catch (e) {
      return Left(ServerFailure(message: e.toString()));
    }
  }
  
  Future<Either<Failure, String>> _initializeUpload({
    required String fileName,
    required int fileSize,
  }) async {
    try {
      final response = await apiClient.post(
        '/videos/initialize',
        data: {
          'fileName': fileName,
          'fileSize': fileSize,
          'contentType': 'video/mp4',
        },
      );
      
      return Right(response.data['videoId']);
    } catch (e) {
      return Left(ServerFailure(message: e.toString()));
    }
  }
  
  Future<Either<Failure, void>> _uploadChunk({
    required String videoId,
    required int chunkIndex,
    required int totalChunks,
    required List<int> chunk,
  }) async {
    try {
      final formData = FormData.fromMap({
        'videoId': videoId,
        'chunkIndex': chunkIndex,
        'totalChunks': totalChunks,
        'chunk': MultipartFile.fromBytes(
          chunk,
          filename: 'chunk_$chunkIndex',
        ),
      });
      
      await apiClient.post(
        '/videos/upload-chunk',
        data: formData,
      );
      
      return const Right(null);
    } catch (e) {
      return Left(ServerFailure(message: e.toString()));
    }
  }
  
  Future<Either<Failure, String>> _finalizeUpload(String videoId) async {
    try {
      final response = await apiClient.post(
        '/videos/finalize',
        data: {'videoId': videoId},
      );
      
      return Right(response.data['videoUrl']);
    } catch (e) {
      return Left(ServerFailure(message: e.toString()));
    }
  }
  
  Future<Either<Failure, void>> cancelUpload(String videoId) async {
    try {
      await apiClient.post(
        '/videos/cancel',
        data: {'videoId': videoId},
      );
      
      return const Right(null);
    } catch (e) {
      return Left(ServerFailure(message: e.toString()));
    }
  }
}
```

### 8.4 Video BLoC

```dart
// video/presentation/bloc/video_bloc.dart
class VideoBloc extends Bloc<VideoEvent, VideoState> {
  final VideoRecordingService recordingService;
  final VideoUploadService uploadService;
  final UploadVideoUseCase uploadVideoUseCase;
  
  VideoBloc({
    required this.recordingService,
    required this.uploadService,
    required this.uploadVideoUseCase,
  }) : super(VideoInitial()) {
    on<InitializeCamera>(_onInitializeCamera);
    on<StartRecording>(_onStartRecording);
    on<StopRecording>(_onStopRecording);
    on<SwitchCamera>(_onSwitchCamera);
    on<TrimVideo>(_onTrimVideo);
    on<CompressVideo>(_onCompressVideo);
    on<UploadVideo>(_onUploadVideo);
    on<CancelUpload>(_onCancelUpload);
  }
  
  Future<void> _onInitializeCamera(
    InitializeCamera event,
    Emitter<VideoState> emit,
  ) async {
    emit(VideoLoading());
    
    try {
      await recordingService.initializeCamera(
        direction: event.direction,
      );
      emit(VideoReady());
    } catch (e) {
      emit(VideoError(e.toString()));
    }
  }
  
  Future<void> _onStartRecording(
    StartRecording event,
    Emitter<VideoState> emit,
  ) async {
    try {
      final path = await recordingService.startRecording();
      emit(VideoRecording(path: path));
    } catch (e) {
      emit(VideoError(e.toString()));
    }
  }
  
  Future<void> _onStopRecording(
    StopRecording event,
    Emitter<VideoState> emit,
  ) async {
    final currentState = state;
    if (currentState is VideoRecording) {
      emit(VideoProcessing());
      
      try {
        final videoPath = await recordingService.stopRecording();
        if (videoPath != null) {
          emit(VideoRecorded(path: videoPath));
        }
      } catch (e) {
        emit(VideoError(e.toString()));
      }
    }
  }
  
  Future<void> _onUploadVideo(
    UploadVideo event,
    Emitter<VideoState> emit,
  ) async {
    final currentState = state;
    if (currentState is VideoRecorded) {
      emit(VideoUploading(progress: 0.0));
      
      final result = await uploadVideoUseCase(
        UploadVideoParams(
          videoFile: File(currentState.path),
          onProgress: (progress) {
            add(UploadProgressUpdated(progress));
          },
        ),
      );
      
      result.fold(
        (failure) => emit(VideoError(failure.message)),
        (videoUrl) => emit(VideoUploaded(videoUrl: videoUrl)),
      );
    }
  }
}
```

---

## 9. Smart Filtering UI Logic

### 9.1 Filter Architecture

```
┌──────────────┐
│ Filter UI    │
└──────────────┘
      │
      ├─→ Filter State Management
      │   ├─→ Active Filters
      │   ├─→ Filter Presets
      │   └─→ Filter History
      │
      └─→ Filter Application
          ├─→ Local Filtering (UI)
          └─→ API Filtering (Server)
```

### 9.2 Filter Models

```dart
// jobs/domain/entities/job_filters.dart
class JobFilters extends Equatable {
  final List<String>? jobTypes;
  final List<String>? locations;
  final SalaryRange? salaryRange;
  final List<String>? industries;
  final ExperienceLevel? experienceLevel;
  final bool? remoteOnly;
  final String? searchQuery;
  final SortOption? sortBy;
  
  const JobFilters({
    this.jobTypes,
    this.locations,
    this.salaryRange,
    this.industries,
    this.experienceLevel,
    this.remoteOnly,
    this.searchQuery,
    this.sortBy,
  });
  
  bool get hasActiveFilters {
    return jobTypes != null ||
        locations != null ||
        salaryRange != null ||
        industries != null ||
        experienceLevel != null ||
        remoteOnly != null ||
        (searchQuery != null && searchQuery!.isNotEmpty);
  }
  
  Map<String, dynamic> toMap() {
    return {
      if (jobTypes != null) 'jobTypes': jobTypes,
      if (locations != null) 'locations': locations,
      if (salaryRange != null) 'salaryRange': {
        'min': salaryRange!.min,
        'max': salaryRange!.max,
      },
      if (industries != null) 'industries': industries,
      if (experienceLevel != null) 'experienceLevel': experienceLevel!.name,
      if (remoteOnly != null) 'remoteOnly': remoteOnly,
      if (searchQuery != null && searchQuery!.isNotEmpty)
        'searchQuery': searchQuery,
      if (sortBy != null) 'sortBy': sortBy!.name,
    };
  }
  
  JobFilters copyWith({
    List<String>? jobTypes,
    List<String>? locations,
    SalaryRange? salaryRange,
    List<String>? industries,
    ExperienceLevel? experienceLevel,
    bool? remoteOnly,
    String? searchQuery,
    SortOption? sortBy,
  }) {
    return JobFilters(
      jobTypes: jobTypes ?? this.jobTypes,
      locations: locations ?? this.locations,
      salaryRange: salaryRange ?? this.salaryRange,
      industries: industries ?? this.industries,
      experienceLevel: experienceLevel ?? this.experienceLevel,
      remoteOnly: remoteOnly ?? this.remoteOnly,
      searchQuery: searchQuery ?? this.searchQuery,
      sortBy: sortBy ?? this.sortBy,
    );
  }
  
  @override
  List<Object?> get props => [
        jobTypes,
        locations,
        salaryRange,
        industries,
        experienceLevel,
        remoteOnly,
        searchQuery,
        sortBy,
      ];
}

class SalaryRange extends Equatable {
  final int min;
  final int max;
  
  const SalaryRange({required this.min, required this.max});
  
  @override
  List<Object?> get props => [min, max];
}

enum ExperienceLevel {
  entry,
  mid,
  senior,
  executive,
}

enum SortOption {
  relevance,
  date,
  salary,
  distance,
}
```

### 9.3 Filter BLoC

```dart
// jobs/presentation/bloc/job_filters_bloc.dart
class JobFiltersBloc extends Bloc<JobFiltersEvent, JobFiltersState> {
  final GetFilterOptionsUseCase getFilterOptionsUseCase;
  
  JobFiltersBloc({
    required this.getFilterOptionsUseCase,
  }) : super(JobFiltersInitial()) {
    on<LoadFilterOptions>(_onLoadFilterOptions);
    on<ApplyFilters>(_onApplyFilters);
    on<ClearFilters>(_onClearFilters);
    on<UpdateJobTypeFilter>(_onUpdateJobTypeFilter);
    on<UpdateLocationFilter>(_onUpdateLocationFilter);
    on<UpdateSalaryRange>(_onUpdateSalaryRange);
    on<UpdateSearchQuery>(_onUpdateSearchQuery);
    on<SaveFilterPreset>(_onSaveFilterPreset);
    on<LoadFilterPreset>(_onLoadFilterPreset);
  }
  
  Future<void> _onLoadFilterOptions(
    LoadFilterOptions event,
    Emitter<JobFiltersState> emit,
  ) async {
    final result = await getFilterOptionsUseCase(NoParams());
    
    result.fold(
      (failure) => emit(JobFiltersError(failure.message)),
      (options) => emit(JobFiltersLoaded(
        filterOptions: options,
        activeFilters: const JobFilters(),
      )),
    );
  }
  
  void _onApplyFilters(
    ApplyFilters event,
    Emitter<JobFiltersState> emit,
  ) {
    final currentState = state;
    if (currentState is JobFiltersLoaded) {
      emit(currentState.copyWith(activeFilters: event.filters));
      
      // Trigger jobs reload with new filters
      // This would be handled by JobsBloc listening to filter changes
    }
  }
  
  void _onClearFilters(
    ClearFilters event,
    Emitter<JobFiltersState> emit,
  ) {
    final currentState = state;
    if (currentState is JobFiltersLoaded) {
      emit(currentState.copyWith(activeFilters: const JobFilters()));
    }
  }
  
  void _onUpdateJobTypeFilter(
    UpdateJobTypeFilter event,
    Emitter<JobFiltersState> emit,
  ) {
    final currentState = state;
    if (currentState is JobFiltersLoaded) {
      final currentFilters = currentState.activeFilters;
      final updatedJobTypes = currentFilters.jobTypes ?? [];
      
      final newJobTypes = updatedJobTypes.contains(event.jobType)
          ? updatedJobTypes.where((t) => t != event.jobType).toList()
          : [...updatedJobTypes, event.jobType];
      
      final updatedFilters = currentFilters.copyWith(
        jobTypes: newJobTypes.isEmpty ? null : newJobTypes,
      );
      
      emit(currentState.copyWith(activeFilters: updatedFilters));
    }
  }
  
  void _onUpdateSalaryRange(
    UpdateSalaryRange event,
    Emitter<JobFiltersState> emit,
  ) {
    final currentState = state;
    if (currentState is JobFiltersLoaded) {
      final updatedFilters = currentState.activeFilters.copyWith(
        salaryRange: event.range,
      );
      
      emit(currentState.copyWith(activeFilters: updatedFilters));
    }
  }
  
  void _onUpdateSearchQuery(
    UpdateSearchQuery event,
    Emitter<JobFiltersState> emit,
  ) {
    final currentState = state;
    if (currentState is JobFiltersLoaded) {
      final updatedFilters = currentState.activeFilters.copyWith(
        searchQuery: event.query.isEmpty ? null : event.query,
      );
      
      emit(currentState.copyWith(activeFilters: updatedFilters));
    }
  }
}
```

### 9.4 Smart Filter UI

```dart
// jobs/presentation/widgets/smart_filter_widget.dart
class SmartFilterWidget extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return BlocBuilder<JobFiltersBloc, JobFiltersState>(
      builder: (context, state) {
        if (state is JobFiltersLoaded) {
          return Column(
            children: [
              // Active Filters Chips
              if (state.activeFilters.hasActiveFilters)
                _buildActiveFiltersChips(context, state.activeFilters),
              
              // Filter Options
              _buildFilterOptions(context, state),
            ],
          );
        }
        
        return const SizedBox.shrink();
      },
    );
  }
  
  Widget _buildActiveFiltersChips(
    BuildContext context,
    JobFilters filters,
  ) {
    return Wrap(
      spacing: AppSpacing.sm,
      runSpacing: AppSpacing.sm,
      children: [
        if (filters.jobTypes != null)
          ...filters.jobTypes!.map((type) => FilterChip(
                label: type,
                isSelected: true,
                onTap: () {
                  context.read<JobFiltersBloc>().add(
                        UpdateJobTypeFilter(type),
                      );
                },
              )),
        
        if (filters.locations != null)
          ...filters.locations!.map((location) => FilterChip(
                label: location,
                isSelected: true,
                onTap: () {
                  // Remove location filter
                },
              )),
        
        if (filters.salaryRange != null)
          FilterChip(
            label: '\$${filters.salaryRange!.min}k - \$${filters.salaryRange!.max}k',
            isSelected: true,
            onTap: () {
              context.read<JobFiltersBloc>().add(
                    UpdateSalaryRange(null),
                  );
            },
          ),
        
        // Clear All
        FilterChip(
          label: 'Clear All',
          isSelected: false,
          onTap: () {
            context.read<JobFiltersBloc>().add(ClearFilters());
          },
        ),
      ],
    );
  }
  
  Widget _buildFilterOptions(
    BuildContext context,
    JobFiltersLoaded state,
  ) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          // Quick Filters
          FilterChip(
            label: 'Remote',
            isSelected: state.activeFilters.remoteOnly == true,
            onTap: () {
              context.read<JobFiltersBloc>().add(
                    ApplyFilters(
                      state.activeFilters.copyWith(
                        remoteOnly: state.activeFilters.remoteOnly == true
                            ? null
                            : true,
                      ),
                    ),
                  );
            },
          ),
          
          // More filters button
          IconButton(
            icon: const Icon(Icons.tune),
            onPressed: () => _showFilterBottomSheet(context, state),
          ),
        ],
      ),
    );
  }
  
  void _showFilterBottomSheet(
    BuildContext context,
    JobFiltersLoaded state,
  ) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (context) => FilterBottomSheet(
        activeFilters: state.activeFilters,
        filterOptions: state.filterOptions,
        onApply: (filters) {
          context.read<JobFiltersBloc>().add(ApplyFilters(filters));
          Navigator.pop(context);
        },
        onReset: () {
          context.read<JobFiltersBloc>().add(ClearFilters());
        },
      ),
    );
  }
}
```

### 9.5 Filter Persistence

```dart
// jobs/data/datasources/filter_local_datasource.dart
class FilterLocalDataSource {
  final LocalStorage localStorage;
  static const String _filterPresetsKey = 'filter_presets';
  static const String _lastFiltersKey = 'last_filters';
  
  Future<void> saveFilterPreset({
    required String name,
    required JobFilters filters,
  }) async {
    final presets = await getFilterPresets();
    presets[name] = filters.toMap();
    await localStorage.save(_filterPresetsKey, presets);
  }
  
  Future<Map<String, dynamic>> getFilterPresets() async {
    return await localStorage.get(_filterPresetsKey) ?? {};
  }
  
  Future<void> saveLastFilters(JobFilters filters) async {
    await localStorage.save(_lastFiltersKey, filters.toMap());
  }
  
  Future<JobFilters?> getLastFilters() async {
    final data = await localStorage.get(_lastFiltersKey);
    if (data == null) return null;
    
    // Convert map back to JobFilters
    return JobFilters.fromMap(data);
  }
}
```

---

## 10. Key Implementation Notes

### 10.1 Dependency Injection

**Choice: get_it package**

```dart
// core/injection/injection_container.dart
final getIt = GetIt.instance;

Future<void> init() async {
  // External
  final sharedPreferences = await SharedPreferences.getInstance();
  getIt.registerLazySingleton(() => sharedPreferences);
  
  // Core
  getIt.registerLazySingleton(() => ApiClient());
  getIt.registerLazySingleton(() => NetworkInfo());
  getIt.registerLazySingleton<LocalStorage>(() => LocalStorageImpl());
  getIt.registerLazySingleton<SecureStorage>(() => SecureStorageImpl());
  
  // Features - Auth
  getIt.registerFactory(() => AuthBloc(
        loginUseCase: getIt(),
        signupUseCase: getIt(),
        logoutUseCase: getIt(),
      ));
  
  // Use Cases
  getIt.registerLazySingleton(() => LoginUseCase(getIt()));
  getIt.registerLazySingleton(() => SignupUseCase(getIt()));
  
  // Repositories
  getIt.registerLazySingleton<AuthRepository>(
    () => AuthRepositoryImpl(
      remoteDataSource: getIt(),
      localDataSource: getIt(),
      networkInfo: getIt(),
    ),
  );
  
  // Data Sources
  getIt.registerLazySingleton<AuthRemoteDataSource>(
    () => AuthRemoteDataSourceImpl(getIt()),
  );
  getIt.registerLazySingleton<AuthLocalDataSource>(
    () => AuthLocalDataSourceImpl(getIt()),
  );
}
```

### 10.2 Error Handling

```dart
// core/errors/failures.dart
abstract class Failure extends Equatable {
  final String message;
  
  const Failure(this.message);
  
  @override
  List<Object> get props => [message];
}

class ServerFailure extends Failure {
  const ServerFailure(super.message);
}

class CacheFailure extends Failure {
  const CacheFailure(super.message);
}

class NetworkFailure extends Failure {
  const NetworkFailure(super.message);
}

class ValidationFailure extends Failure {
  const ValidationFailure(super.message);
}

// core/errors/error_handler.dart
class ErrorHandler {
  static String getErrorMessage(Failure failure) {
    switch (failure.runtimeType) {
      case ServerFailure:
        return 'Server error: ${failure.message}';
      case NetworkFailure:
        return 'No internet connection';
      case CacheFailure:
        return 'Local storage error';
      case ValidationFailure:
        return failure.message;
      default:
        return 'An unexpected error occurred';
    }
  }
}
```

### 10.3 Network Configuration

```dart
// core/network/api_client.dart
class ApiClient {
  late Dio _dio;
  
  ApiClient() {
    _dio = Dio(BaseOptions(
      baseUrl: ApiConstants.baseUrl,
      connectTimeout: const Duration(seconds: 30),
      receiveTimeout: const Duration(seconds: 30),
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    ));
    
    _dio.interceptors.addAll([
      TokenInterceptor(),
      LoggingInterceptor(),
      ErrorInterceptor(),
    ]);
  }
  
  Future<Response> get(String path, {Map<String, dynamic>? queryParameters}) {
    return _dio.get(path, queryParameters: queryParameters);
  }
  
  Future<Response> post(String path, {dynamic data}) {
    return _dio.post(path, data: data);
  }
  
  // ... other methods
}
```

### 10.4 Testing Strategy

```dart
// Example: Unit Test for Use Case
void main() {
  late LoginUseCase useCase;
  late MockAuthRepository mockRepository;
  
  setUp(() {
    mockRepository = MockAuthRepository();
    useCase = LoginUseCase(mockRepository);
  });
  
  test('should return User when login is successful', () async {
    // Arrange
    final tUser = User(id: '1', email: 'test@test.com');
    when(mockRepository.login(any))
        .thenAnswer((_) async => Right(tUser));
    
    // Act
    final result = await useCase(LoginParams(
      email: 'test@test.com',
      password: 'password',
    ));
    
    // Assert
    expect(result, Right(tUser));
    verify(mockRepository.login(any)).called(1);
  });
}
```

### 10.5 Performance Optimization

1. **Lazy Loading**: Load data only when needed
2. **Caching**: Cache API responses and images
3. **Image Optimization**: Use cached_network_image
4. **List Virtualization**: Use ListView.builder
5. **Code Splitting**: Split code into modules
6. **Background Processing**: Use isolates for heavy operations

### 10.6 Security Considerations

1. **Secure Storage**: Store tokens in secure storage
2. **Certificate Pinning**: Implement SSL pinning
3. **Input Validation**: Validate all user inputs
4. **API Security**: Use HTTPS, implement token refresh
5. **Biometric Auth**: Support biometric authentication

---

## Conclusion

This architecture provides:

✅ **Clean Architecture**: Separation of concerns, testable, maintainable  
✅ **Scalability**: Easy to add new features  
✅ **Performance**: Optimized for mobile devices  
✅ **Type Safety**: Strong typing with Dart  
✅ **Reusability**: Shared components and utilities  
✅ **Testability**: Easy to unit test and integration test  
✅ **Maintainability**: Clear structure and patterns  

The architecture is production-ready and follows industry best practices for Flutter mobile applications.

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: Engineering Team


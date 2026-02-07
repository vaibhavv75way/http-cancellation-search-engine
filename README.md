# HTTP Cancellation Search Engine

A modern Angular product search application demonstrating **HTTP request cancellation** using RxJS operators. This project showcases best practices for handling asynchronous search operations with automatic request cancellation to prevent race conditions and optimize performance.

## 🎯 Overview

This application is a real-time product search engine that queries the DummyJSON API. It implements sophisticated HTTP request management using RxJS `switchMap` operator, which automatically cancels previous pending requests when new search queries are initiated, ensuring only the most recent search results are displayed.

## 📹 Demo Video
**[Watch Demo Video](https://drive.google.com/file/d/1FKRJIZqj3MIFsTkDK4damxJ191P-EIKx/view?usp=sharing)**


## ✨ Features

- **Smart HTTP Cancellation**: Automatically cancels outdated requests using RxJS `switchMap`
- **Debounced Search**: 400ms debounce to reduce unnecessary API calls
- **Real-time Search**: Live search results as you type
- **Loading States**: Visual feedback during data fetching
- **Error Handling**: Graceful error management with user-friendly messages
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **Modern Angular**: Uses standalone components and reactive forms
- **Product Display**: Grid layout with product images, descriptions, prices, and categories


## 🛠️ Technologies Used

- **Angular 21.1.0** - Modern web application framework
- **RxJS 7.8.0** - Reactive programming for HTTP request management
- **TypeScript 5.9.2** - Type-safe development
- **Tailwind CSS 4.1.12** - Utility-first CSS framework
- **Vitest 4.0.8** - Fast unit testing framework
- **DummyJSON API** - Mock product data source

## 🏗️ Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── product.ts          # Product interface definition
│   ├── search/
│   │   ├── search.ts           # Search component with RxJS logic
│   │   ├── search.service.ts   # HTTP service for API calls
│   │   ├── search.html         # Search component template
│   │   └── search.css          # Component-specific styles
│   ├── app.ts                  # Root component
│   ├── app.config.ts           # Application configuration
│   └── app.routes.ts           # Routing configuration
├── index.html                  # Main HTML file
├── main.ts                     # Application bootstrap
└── styles.css                  # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v11.6.2 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd http-cancellation-search-engine
```

2. Install dependencies:
```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you modify source files.

## 🔑 Key Implementation Details

### HTTP Request Cancellation

The application uses RxJS operators to manage HTTP requests efficiently:

```typescript
this.results$ = this.searchControl.valueChanges.pipe(
  startWith(''),
  debounceTime(400),           // Wait 400ms after user stops typing
  distinctUntilChanged(),       // Only emit if value changed
  switchMap(query =>            // Cancel previous request, start new one
    this.searchService.search(query ?? '')
  )
);
```

**How it works:**
- `debounceTime(400)`: Waits 400ms after the user stops typing before making a request
- `distinctUntilChanged()`: Prevents duplicate requests for the same search term
- `switchMap()`: **Cancels the previous HTTP request** when a new one is triggered, ensuring only the latest request completes

### Benefits of This Approach

1. **Prevents Race Conditions**: Earlier requests won't overwrite newer results
2. **Reduces Server Load**: Fewer unnecessary API calls
3. **Better User Experience**: Always shows results matching the current search term
4. **Resource Efficient**: Cancels in-flight requests that are no longer needed

## 🧪 Running Tests

Execute unit tests with Vitest:

```bash
npm test
# or
ng test
```

## 🏗️ Building for Production

Build the project for production:

```bash
npm run build
# or
ng build
```

Build artifacts will be stored in the `dist/` directory, optimized for performance.

## 📦 Additional Commands

- **Watch mode**: `npm run watch` - Build and watch for changes
- **Generate component**: `ng generate component component-name`
- **View all schematics**: `ng generate --help`

## 🎨 UI Features

- Modern, clean interface with Tailwind CSS
- Responsive grid layout (1-4 columns based on screen size)
- Smooth hover effects and transitions
- Product cards with images, titles, descriptions, prices, and categories
- Loading and error state indicators
- Empty state handling

## 📚 Learning Resources

- [Angular CLI Documentation](https://angular.dev/tools/cli)
- [RxJS Documentation](https://rxjs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 📝 License

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.2.

---

**Built with ❤️ using Angular and RxJS**

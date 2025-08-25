// import { Switch, Route } from "wouter";
// import { queryClient } from "./lib/queryClient";
// import { QueryClientProvider } from "@tanstack/react-query";
// import { Toaster } from "@/components/ui/toaster";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { useAuth } from "@/hooks/useAuth";
// import NotFound from "@/pages/not-found";
// import Landing from "@/pages/Landing";
// import Home from "@/pages/Home";
// import CollegePage from "@/pages/CollegePage";
// import Explore from "@/pages/Explore";
// import Predictor from "@/pages/Predictor";
// import Admin from "@/pages/Admin";

// function Router() {
//   const { isAuthenticated, isLoading } = useAuth();

//   return (
//     <Switch>
//       {isLoading || !isAuthenticated ? (
//         <>
//           <Route path="/" component={Landing} />
//           <Route path="/explore" component={Explore} />
//           <Route path="/college/:id" component={CollegePage} />
//           <Route path="/predictor" component={Predictor} />
//           <Route path="/admin" component={Admin} />
//         </>
//       ) : (
//         <>
//           <Route path="/" component={Home} />
//           <Route path="/explore" component={Explore} />
//           <Route path="/college/:id" component={CollegePage} />
//           <Route path="/predictor" component={Predictor} />
//           <Route path="/admin" component={Admin} />
//         </>
//       )}
//       <Route component={NotFound} />
//     </Switch>
//   );
// }

// function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Router />
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// }

// export default App;










import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";

// Existing pages
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import CollegePage from "@/pages/CollegePage";
import Explore from "@/pages/Explore";
import Predictor from "@/pages/Predictor";
import Admin from "@/pages/Admin";
import Compare from "@/pages/Compare";
import Forum from "@/pages/Forum";
import Admissions from "@/pages/Admissions";
import chatbot from "@/pages/chatbot"; // ✅ Capitalized

import Privacy from "@/pages/Privacy";
import TermsOfService from "@/pages/Termofservice";
import DataLink from "@/pages/datalink"; // ✅ Capitalized
import Placement from "@/pages/placement";
import Cutoff from "@/pages/cutoff";
import Campus from "@/pages/campus";
import StudentReview from "@/pages/studentreview";
import FAQ from "@/pages/FAQ";
import campusinsights from "@/pages/CampusInsights"; 
// import AddCollege from "@/pages/AddCollege";


function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Root route */}
      <Route
        path="/"
        component={isLoading || !isAuthenticated ? Landing : Home}
      />

      {/* Main routes */}
      <Route path="/explore" component={Explore} />
      <Route path="/college/:id" component={CollegePage} />
      <Route path="/predictor" component={Predictor} />
      <Route path="/admin" component={Admin} />

      {/* Footer routes */}
      <Route path="/privacy" component={Privacy} />
      <Route path="/termofservice" component={TermsOfService} /> 
      <Route path="/datalink" component={DataLink} />
      <Route path="/placement" component={Placement} />
      <Route path="/cutoff" component={Cutoff} />
      <Route path="/campus" component={Campus} />
      <Route path="/studentreview" component={StudentReview} />
      <Route path="/faq" component={FAQ} />
      {/* <Route path="/add-college" component={AddCollege} />  */}
      <Route path="/compare" component={Compare} />
      <Route path="/forum" component={Forum} />
      <Route path="/admissions" component={Admissions} />
      <Route path="/chatbot" component={chatbot} />
      <Route path="/campusinsights" component={campusinsights} />

      {/* Fallback route for 404 */}

      {/* Fallback */}
      <Route path="*" component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

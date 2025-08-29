import { AuthProvider } from './contexts/AuthContext.jsx';
import MainApp from './MainApp.jsx';

const App = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

export default App;
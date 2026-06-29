import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Translator from './pages/Translator';
import StringGenerator from './pages/StringGenerator';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Translator />} />
        <Route path="/generator" element={<StringGenerator />} />
      </Routes>
    </Layout>
  );
}

export default App;

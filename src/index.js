import React from 'react';
import ReactDOM from 'react-dom/client';
import  Header from './Header';
import CounterApp from './Demo1';
import ShowHideApp from'./Demo2';
import TodoApp from './Demo3';
import QuoteApp from'./Demo5';
import Counter from'./Hook1';
import Users from'./Hook2';
import DisplayTheme from './Hook3';

import ThemeContext from './ThemeContext';

import FormSubmissionExample from './Formsubmission';
import EventHandlingExample from './EventHandling';
import Footer from './Footer';
import FavoriteColor from './FavoriteColor';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
<Header/>
<CounterApp/>
<ShowHideApp/>
<TodoApp/>
<QuoteApp/>
<EventHandlingExample/>

<FormSubmissionExample/>
<Footer />

<Counter/>
<Users/>
<DisplayTheme/>
<ThemeContext/>
<FavoriteColor/>
  </React.StrictMode>
);



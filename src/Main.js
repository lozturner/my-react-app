
import React from 'react';
import styled from 'styled-components';
import { Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';

const MainWrapper = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const Slogan = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const Button = styled.button`
  background-color: #282c34;
  color: white;
  padding: 10px 20px;
  margin: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

// Extract links to a separate component
const LinkButton = ({to, children}) => (
  <Link to={to}><Button>{children}</Button></Link>
);

const Home = () => (
  <div>
    <Slogan>Anything you can do, I can make you do better.</Slogan>
    <LinkButton to="/savetime">Do you want to save time?</LinkButton>
    <LinkButton to="/savemoney">Do you want to save money?</LinkButton>
    <LinkButton to="/makebusinesslean">Do you want to make your business more lean?</LinkButton>
  </div>
);

const SaveTime = () => (
  <h2>Save Time Page</h2>
);

const SaveMoney = () => (
  <h2>Save Money Page</h2>
);

const MakeBusinessLean = () => (
  <h2>Make Business Lean Page</h2>
);

// Extract routes to a separate object
const routes = [
  {path: '/', component: Home, exact: true},
  {path: '/savetime', component: SaveTime},
  {path: '/savemoney', component: SaveMoney},
  {path: '/makebusinesslean', component: MakeBusinessLean}
];

const Main = () => (
  <MainWrapper>
    <Routes>
      {routes.map(route => <Route key={route.path} path={route.path} element={<route.component />} />)}
    </Routes>
  </MainWrapper>
);

export default Main;

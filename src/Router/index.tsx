import React from 'react'
import {Routes, Route,Navigate } from "react-router-dom";
import HomePage from '../myApp/home/HomePage';
import Login from '../404/Login';
import ErrorPage from '../404/ErrorPage';

import InsuranceAll from '../myApp/insurance/InsuranceAll';
import EndCoverage from '../myApp/insurance/EndCoverage';
import ReportTreatment from '../myApp/reports/ReportTreatment';
import ReportTreatmentTrack from '../myApp/reports/ReportTreatmentTrack';
// import ViewUseTreatment from '../myApp/Views/viewUseTreatment';
import CheckUseTreatment from '../myApp/insurance/CheckUseTreatment';
import InsuranceOut from '../myApp/insurance/InsuranceOut';
import ReportTreatmentNew from '../myApp/reports/ReportTreatmentNew';
import FormEditTreatment from '../myApp/treatment/FormEditTreatment';

const Appication: React.FC =  ()=> {

  return (
    <Routes>
         <Route path='/' element={<Navigate replace to={'home'} />} />
          <Route path="home" element={<HomePage />} />
          <Route path="login" element={<Login />} />
          <Route path="*" element={<Navigate replace to={'/404'} />} />
          <Route path="404" element={<ErrorPage />} /> 


          <Route path="insurance">
          <Route index element={<InsuranceAll />} />
          <Route path="end" element={<EndCoverage />} />
          <Route path="check" element={<CheckUseTreatment />} />
          <Route path="out" element={<InsuranceOut />} />
          </Route>
          <Route path="treat-edit" element={<FormEditTreatment />} />
          <Route path="report">
          <Route index element={<ReportTreatment />} />
          <Route path="track" element={<ReportTreatmentTrack />} />
          </Route>
          <Route path="treat-new" element={<ReportTreatmentNew />} />
          {/* <Route path="view" element={<ViewUseTreatment />} /> */}
    </Routes>
  )
}
export default Appication;


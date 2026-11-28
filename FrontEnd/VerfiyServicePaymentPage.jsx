import axios from 'axios';
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


const API_BASE = "https://medicare-backend-83a3.onrender.com";
const VerfiyServicePaymentPage = () => {

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        let cancelled=false;
        const VerfiyServicePayment = async () => {
            const params = new URLSearchParams(location.search || "");
            const sessionId = params.get("session_id");
             if(location.pathname === "/service-appointment/cancel"){
                if(!cancelled){
                    navigate("/appointments?service_payment=Cancelled",{
                        replace:true,
                    });
                }
                return;
            }

            if(!sessionId){
                if(!cancelled){
                     navigate("/appointments?service_payment=Failed",{
                        replace:true,
                    });
                }
                return;
            }
            try{
                const res=await axios.get(`${API_BASE}/api/service-appointments/confirm`,{
                    params:{session_id:sessionId},
                    timeout:15000,
                },
            );
                if(cancelled) return;
                if(res?.data?.success){
                     navigate("/appointments?service_payment=Paid",{replace:true});
                }else{
                     navigate("/appointments?service_payment=Failed",{replace:true});
                }
            }
             catch(error){
                console.error("Payment Verification Failed:",error);
                if(!cancelled)
                     navigate("/appointments?payment_status=Failed",{replace:true});
            }
        };
        VerfiyServicePayment();
        return() =>{
            cancelled=true;
        };
    },[location,navigate]);
    return null;
};

export default VerfiyServicePaymentPage;
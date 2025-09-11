import {createBrowserRouter} from "react-router-dom"
import Layout from "../layout/layout"
import Home from "../pages/home"
import {Suspense,lazy} from "react"
import Loading from "../loaders/loading"
import ServiceProviderSignUp from "../pages/service-provider-signUp"
import UserSignUp from "../pages/user-sign-form"

import {homeRequests} from "../crud/home-requests"
import {findServices} from "../crud/booking"
import BookingService from "../pages/booking-service"
import PaymentSuccess from "../pages/payment-success"


const BookingPage = lazy(()=>import("../pages/booking-page"))
const CategoryPage = lazy(()=>import("../pages/category-page"))
const DynamicCategory  = lazy(()=>import("../pages/dynamic-category"))
const AllServicesPage = lazy(()=>import("../pages/all-services"))
const CategoryIndex = lazy(()=>import("../pages/category-index"))
const SingleServicePage = lazy(()=>import("../pages/single-service"))
const ServiceInfoPage = lazy(()=>import("../pages/service-informationPage"))
const SearchPage = lazy(()=>import("../pages/search-page"))
const LoginPage = lazy(()=>import("../pages/login"))
const SignUpPage = lazy(()=>import("../pages/sign-up"))
const ProviderHomePage = lazy(()=>import("../provider-pages/homepage"))
const ProfilePage = lazy(()=>import("../provider-pages/profile"))
//const BookService = lazy(()=>import("../pages/booking-service"))
const MyServices = lazy(()=>import("../provider-pages/my-services"))
const AddService = lazy(()=>import("../provider-pages/add-service"))
const ProviderLayout = lazy(()=>import("../layout/provider-layout"))
const ViewServices = lazy(()=>import("../provider-pages/view-services"))
const CommentsPage = lazy(()=>import("../pages/comments-page"))
const SimilarPage = lazy(()=>import("../pages/similar-page"))
const BookingsPage = lazy(() =>import("../provider-pages/bookings"))
const ForgotPassword = lazy(()=>import("../pages/forgot-password"))
const RecoverPassword = lazy(()=>import("../pages/recover-password"))
const AccountPage = lazy(()=>import("../pages/account-page"))
const FavoritesPage = lazy(() => import("../pages/favorites"))
const SecurityPage = lazy(() => import("../pages/security"))
const HistoryPage = lazy(() => import("../pages/history"))
const AboutPage = lazy(()=>import("../pages/about"))

const routerPages = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                index:true,
                loader:homeRequests,
                element:<Home/>,
            },
            {
                path:"about-us",
                element:(
                    <Suspense fallback={<Loading/>}>
                        <AboutPage/>
                    </Suspense>
                )
            },
            {
                path:'booking',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <BookingPage/>
                    </Suspense>
                ),
                children:[
                    {
                        index:true,
                        //loader:findServices,
                        element:(
                            <Suspense fallback={<Loading/>}>
                                <AllServicesPage/>
                            </Suspense>
                        )
                    }
                ]

            },
            {
                path:'booking/categories',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <CategoryPage/>
                    </Suspense>
                ),
                children:[
                    {
                        index:true,
                        element:(
                            <Suspense fallback={<Loading/>}>
                                <CategoryIndex/>
                            </Suspense>
                        )
                    },
                    {
                        path:":category",
                        element:(
                            <Suspense>
                                <DynamicCategory/>
                            </Suspense>
                        )
                    }
                ]
            },
            {
                path:"client-account",
                element:(
                    <Suspense fallback={<Loading/>}>
                        <AccountPage/>
                    </Suspense>
                ),
                children:[
                    {
                        index:true,
                        element:(
                            <Suspense fallback={<Loading/>}>
                                <FavoritesPage/>
                            </Suspense>
                        )
                    },
                    {
                        path:"security",
                        element:(
                            <Suspense fallback={<Loading/>}>
                                <SecurityPage/>
                            </Suspense>
                        )
                    },
                    {
                        path:"history",
                        element:(
                            <Suspense fallback={<Loading/>}>
                                <HistoryPage/>
                            </Suspense>
                        )
                    }
                ]
            }
        ]
    },
    {
        path:'booking/service/information/:serviceID',
        element:(
            <Suspense fallback={<Loading/>}>
                    <SingleServicePage bookingURL={'../../booking-type'} isRelative={true}/>
            </Suspense>
        ),
        children:[
            {
                index:true,
                element:(
                    <Suspense fallback={<Loading/>}>
                        <ServiceInfoPage/>
                    </Suspense>
                )
            },
            {
                path:'comments',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <CommentsPage/>
                    </Suspense>
                )
            },
            {
                path:'similar-items',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <SimilarPage isRelative={true} serviceURL={'../..'} bookingURL={'../../../booking-type'}/>
                    </Suspense>
                )
            }
        ]
    },
    {
        //we provide false on urlLink so the routing which will be applied is the one we defined
        //not one passed as props since we passed false and isRelative we give it true for route to be relative
        path:'booking/categories/service/information/:serviceID',
        element:(
            <Suspense fallback={<Loading/>}>
                <SingleServicePage bookingURL={'../../../../service/booking-type'} conditional1={'../../..'} conditional2={'../../..'} conditional3={'../../..'} isRelative={true}/>
            </Suspense>
        ),
        children:[
            {
                index:true,
                element:(
                    <Suspense fallback={<Loading/>}>
                        <ServiceInfoPage/>
                    </Suspense>
                )
            },
            {
                path:'comments',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <CommentsPage/>
                    </Suspense>
                )
            },
            {
                path:"similar-items",
                element:(
                    <Suspense fallback={<Loading/>}>
                        <SimilarPage isRelative={true} serviceURL={'../..'} bookingURL={'../../../../../service/booking-type'}/>
                    </Suspense>
                )
            }
        ]
        
    },
    {
        path:'services/search',
        element:(
            <Suspense fallback={<Loading/>}>
                <SearchPage/>
            </Suspense>
        )
    },
    {
        path:'login',
        element:(
            <Suspense fallback={<Loading/>}>
                <LoginPage/>
            </Suspense>
        )
    },
    {
        path:'sign-up',
        element:(
            <Suspense fallback={<Loading/>}>
                <SignUpPage/>
            </Suspense>
        ),
        children:[
            {
                index:true,
                element:<UserSignUp/>
            },
            {
                path:'service-provider',
                element:<ServiceProviderSignUp/>
            }
        ]                                                                                                                                                                                                                                                                                                                                                                                                                                        
    },
    {
        path:"booking/service/booking-type/:serviceID",
        element:( 
            <Suspense>
                <BookingService/>
            </Suspense>
        )                                               
    },
    {
        path:'service-provider',
        element:(
            <Suspense fallback={<Loading/>}>
                <ProviderLayout/>
            </Suspense>
        ),
        children:[
            {
                index:true,
                element:(
                    <Suspense fallback={<Loading/>}>
                        <ProviderHomePage/>
                    </Suspense>
                )
            },
            {
                path:'profile',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <ProfilePage/>
                    </Suspense>
                )
            },
            {
                path:'my-services',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <MyServices/>
                    </Suspense>
                )
            },
            {
                path:'my-services/add-service',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <AddService/>
                    </Suspense>
                )
            },
            {
                path:'my-services/view',
                element:(
                    <Suspense fallback={<Loading/>}>
                        <ViewServices/>
                    </Suspense>
                )
            },
            {
                path:"bookings",
                element:(
                    <BookingsPage/>
                )
            }

        ]
    },
    {
        path:"payment-success",
        element:<PaymentSuccess/>
    },

    {
        path:"forgot-password",
        element:(
            <Suspense fallback={<Loading/>}>
                <ForgotPassword/>
            </Suspense>
        )
    },

    {
        path:"recover-password",
        element:(
            <Suspense fallback={<Loading/>}>
                <RecoverPassword/>
            </Suspense>
        )
    },

    {
        path:'*',
        element:<h1>Page not found</h1>
    }

])

export default routerPages
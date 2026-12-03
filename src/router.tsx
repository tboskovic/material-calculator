import { Route, Routes } from "react-router"
import { AppLayout } from "./components/layout/AppLayout"
import { Calculator } from "./pages/Calculator/Calculator"
import { CreateSchema } from "./pages/CreateSchema/CreateSchema"
import { Homepage } from "./pages/Homepage/Homepage"

export const AppRouter = () => {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<Homepage />} />
                <Route path="/new" element={<CreateSchema />} />
                <Route path="/calculator" element={<Calculator />} />
            </Route>
        </Routes>
    )
}

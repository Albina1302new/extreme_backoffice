import { isRouteErrorResponse, useRouteError } from "react-router-dom"

export const Error = () => {
    const error = useRouteError()
//
    const message = isRouteErrorResponse(error) ? `$(error.status) $(error.statusText)` : error?.message || 'Ukent fejl'
    return(
        <sektion>
            {message}
        </sektion>
    )
}
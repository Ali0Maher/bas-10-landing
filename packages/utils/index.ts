export type ExtractProps<T> = T extends React.ComponentType<infer P> ? P : T

export type ValueOf<T> = T[keyof T]

export const sendRequest = async <ResponseData>(
    params:
        | {
            url: string
            method: string
            body?: Record<string, unknown> | FormData
        }
        | string
): Promise<{ data?: ResponseData; error?: Error; response?: Response }> => {
    let response
    try {
        const url = typeof params === 'string' ? params : params.url
        response = await fetch(url, {
            method: typeof params === 'string' ? 'GET' : params.method,
            mode: 'cors',
            headers:
                typeof params !== 'string' && isDefined(params.body)
                    ? {
                        'Content-Type': 'application/json',
                    }
                    : undefined,
            body:
                typeof params !== 'string' && isDefined(params.body)
                    ? JSON.stringify(params.body)
                    : undefined,
        })
        const data = await response.json()
        if (!response.ok) throw 'error' in data ? data.error : data
        return { data, response }
    } catch (e) {
        console.error(e)
        return { error: e as Error, response }
    }
}

export const isDefined = <T>(
    value: T | undefined | null
): value is NonNullable<T> => value !== undefined && value !== null

export const isNotDefined = <T>(
    value: T | undefined | null
): value is undefined | null => value === undefined || value === null

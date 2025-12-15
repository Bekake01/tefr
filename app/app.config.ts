export default defineAppConfig({
    ui: {
        colors: {
            primary: 'blue',
        },
        input: {
            slots: {
                root: 'w-full'
            },
        },
        modal: {
            slots: {
                overlay: 'bg-gray-950/70 dark:bg-gray-950/80',
                header: 'py-2 pr-12 pl-4 md:pr-12 md:pl-4 min-h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 rounded-t-lg',
                body: 'p-2 sm:p-3 sm:px-4 scrollbar-hidden myscroll bg-white dark:bg-gray-900 rounded-b-lg',
                footer: 'p-2 sm:px-1 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 rounded-b-lg',
                close: 'absolute top-2 right-2 color-red-500 dark:color-red-400'
            },
            variants: {
                fullscreen: {
                    false: {
                        content: 'md:w-[400px] md:max-w-[420px] w-[calc(100%-3rem)] bg-white dark:bg-gray-900'
                    }
                }
            }
        }
    }
})

export const paths = {
  home: {
    getHref: () => '/',
  },
  auth: {
    login: (redirectTo?: string | null | undefined) =>
      `/login${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''}`,
  },
} as const;

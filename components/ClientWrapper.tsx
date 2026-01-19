// ClientWrapper.tsx
'use client';

import AppProvider from '@/provider/AppProvider';
import React from 'react';

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
    return <AppProvider>{children}</AppProvider>;
}

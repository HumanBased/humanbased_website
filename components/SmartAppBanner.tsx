import React from 'react';
import { APP_STORE_ID } from '../config/site';

// Apple's Smart App Banner. React hoists <meta> into <head>, and the build's prerender
// snapshots it, so it is in the static HTML. It only shows in Safari on iPhone and iPad.
// Render it on PurposeBased pages only.
const SmartAppBanner: React.FC = () => <meta name="apple-itunes-app" content={`app-id=${APP_STORE_ID}`} />;

export default SmartAppBanner;

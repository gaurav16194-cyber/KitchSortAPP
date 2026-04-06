import { registerRootComponent } from 'expo';

import App from './App';
import PartnerApp from './PartnerApp';

// Toggle this flag to switch between builds:
// false = Employer app (restaurants/cafes)
// true  = KitchSort Partner app (freelancers)
const USE_PARTNER_APP = true;

const Root = USE_PARTNER_APP ? PartnerApp : App;

registerRootComponent(Root);

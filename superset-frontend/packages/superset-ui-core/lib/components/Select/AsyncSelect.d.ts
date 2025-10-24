/// <reference types="react" />
import { AsyncSelectProps, AsyncSelectRef } from './types';
/**
 * This component is a customized version of the Antdesign 4.X Select component
 * https://ant.design/components/select/.
 * This Select component provides an API that is tested against all the different use cases of Superset.
 * It limits and overrides the existing Antdesign API in order to keep their usage to the minimum
 * and to enforce simplification and standardization.
 * It is divided into two macro categories, Static and Async.
 * The Static type accepts a static array of options.
 * The Async type accepts a promise that will return the options.
 * Each of the categories come with different abilities. For a comprehensive guide please refer to
 * the storybook in @superset-ui/core/components/Select/Select.stories.tsx.
 */
declare const AsyncSelect: import("react").ForwardRefExoticComponent<Omit<AsyncSelectProps, "ref"> & import("react").RefAttributes<AsyncSelectRef>>;
export default AsyncSelect;
//# sourceMappingURL=AsyncSelect.d.ts.map
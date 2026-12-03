import { __ } from '@wordpress/i18n';
import { useBlockProps } from '@wordpress/block-editor';
import { Disabled } from '@wordpress/components';
import { ServerSideRender } from '@wordpress/server-side-render';
import EventsInspector from './inspector';
import icons from './icons';

const EventsArchiveEdit = ( props ) => {
	const blockProps = useBlockProps();

	return (
		<>
			<EventsInspector { ...props } />
			<div { ...blockProps }>
				<div className="ck-custom-archive__preview">This is a preview of the Events archive. <br />To update the items, go to <strong>Events</strong> in the Admin Dashboard. To modify the layout use the block settings. </div>

				<Disabled>
					<ServerSideRender
						block="carkeek-events/archive"
						attributes={ props.attributes }
					/>
				</Disabled>
			</div>
		</>
	);
};

export default EventsArchiveEdit;

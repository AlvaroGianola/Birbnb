import { Box, Divider } from '@mui/material';
import { Description } from "../../components/description/Description";
import { Features } from "../../components/features/Features";
import { BookingInfo } from '../bookingInfo/BookingInfo';

export function Detail() {
    return (
        <Box>
            <Description />
            <Divider sx={{ mb: 3 }} />
            <Features />
            <Divider sx={{ mb: 3 }} />
            <BookingInfo />
        </Box>
    );
}

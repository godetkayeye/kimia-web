// @ts-ignore
import PropTypes from 'prop-types'
import Image from "next/image";
// @ts-ignore
import logoImgText from '@public/logo.png';


const Logo = (props: any) => {
    const {iconOnly, mode, className, navMode, style, logoWidth, color} = props;

    return (
        <Image
            style={{ "margin": "10px auto 0" }}
            src={logoImgText}
            width={logoWidth}
            height={logoWidth}
            alt="logo"
            priority
        />
    );
}

Logo.defaultProps = {
    mode: 'light',
    iconOnly: false,
    logoWidth: 120,
    color: '#005BAC',
    navMode: 'default',
}

Logo.propTypes = {
    mode: PropTypes.oneOf(['light', 'dark']),
    iconOnly: PropTypes.boolean,
    imgClass: PropTypes.string,
    logoWidth: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}

export default Logo
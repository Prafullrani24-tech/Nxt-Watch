import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const SearchVideosContainer = styled.div`
       display: flex;
       flex-direction: column;
       background-color: ${props => props.bgColor};
       overflow-y: scroll;
       padding: 30px;
       `

export const SearchInput = styled.input`
     widht: 250px;
     border: 1px solid #64748b;
     border-radius: 2px;
     margin-left: 60px;
     padding: 3px;
     padding-right: 10px;
     padding-left: 10px;
`

export const VideosContainer = styled.ul`
     display: flex;
     flex-direction: column;
     list-style-type: none;
`

export const TrendingHeadContainer = styled.div`
     display: flex;
     align-items: center;
     height: 100px;
     margin-left: 50px;
     background-color: ${props => props.bgColor};
     widht: 100%;
     
`

export const TrendingLogo = styled.div`
     background-color: #94a3b8;
     border: 0px none;
     border-radius: 50px;
     height: 50px;
     width: 50px;
     display: flex;
     justify-content: center;
     align-items: center;
     margin: 10px;
`

export const TrendingHead = styled.h11`
     color: ${props => props.color};
     font-family:  'Roboto';
     font-weight: bold;

`

export const ProductsLoaderContainer = styled.div``

export const HomeStickyContainer = styled.div``

export const HomeSideContainer = styled.div``

export const HomeContainer = styled.div``

export const NotFoundContainer = styled.div``

export const Image = styled.img``

export const Heading = styled.h1``

export const Desc = styled.p``

export const NavLink = styled(Link)``

export const Retry = styled.button``

import { useSelector, useDispatch } from 'react-redux'
import { 
  setStore,
  updateStore,
  updateTheme,
  toggleSection,
  updateSocialLinks
} from '../store/slices/shopkeeperStoreSlice'

export const useShopkeeperStore = () => {
  const dispatch = useDispatch()
  const { store, loading, error } = useSelector(state => state.shopkeeperStore)

  const updateStoreInfo = (data) => {
    dispatch(updateStore(data))
  }

  const updateStoreTheme = (themeData) => {
    dispatch(updateTheme(themeData))
  }

  const toggleStoreSection = (sectionId) => {
    dispatch(toggleSection(sectionId))
  }

  const updateSocialMediaLinks = (links) => {
    dispatch(updateSocialLinks(links))
  }

  return {
    store,
    loading,
    error,
    updateStoreInfo,
    updateStoreTheme,
    toggleStoreSection,
    updateSocialMediaLinks
  }
}

export default useShopkeeperStore